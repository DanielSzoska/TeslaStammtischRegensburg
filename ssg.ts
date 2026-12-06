import { spawn } from "child_process"
import fs from "fs"
import path from "path"
import { type BrowserContext, type BrowserContextOptions, chromium, devices } from "playwright"
import prettier from "prettier"
import treeKill from "tree-kill"


const OUTPUT_DIR = path.join("dist", "static")
const VITE_PREVIEW_PORT = 4173

const STATIC_ROUTES = [ "/", "/termine" ]

const BROWSER_DEVICE = devices["iPhone 16 Pro"] ?? devices["iPhone 14 Pro"]

const BROWSER_CONTEXT: BrowserContextOptions = {
	...BROWSER_DEVICE,
	locale: "de-DE",
	timezoneId: "Europe/Berlin",
	colorScheme: "light"
}

async function startServer(port: number): Promise<number> {
	console.log("Starting Vite Preview Server...")

	// something already answering here would get rendered instead of this build
	if (await isAnswering(`http://localhost:${port}/`)) {
		throw new Error(`Port ${port} is already in use; stop the other server (e.g. a running \`vite preview\`) first`)
	}

	// start vite's preview server and use it as webserver
	// single command string: passing an args array together with shell: true is deprecated (DEP0190)
	// --strictPort: fail instead of silently moving to another port (we would then render whatever runs on this one)
	const process = spawn(`vite preview --port ${port} --strictPort`, {
		stdio: "inherit",
		shell: true
	})

	let exitCode: number | null = null
	process.on("exit", code => exitCode = code)

	await waitForServer(`http://localhost:${port}/`, () => exitCode)

	return process.pid!
}

async function isAnswering(url: string) {
	try {
		await fetch(url)
		return true
	} catch {
		return false
	}
}

async function waitForServer(url: string, exited: () => number | null, timeoutMs = 30_000) {
	const deadline = Date.now() + timeoutMs

	while (Date.now() < deadline) {
		if (exited() !== null) {
			throw new Error(`Vite preview server exited with code ${exited()} before it was ready`)
		}

		try {
			const response = await fetch(url)
			if (response.ok) return
		} catch {
			// not listening yet
		}

		await new Promise(r => setTimeout(r, 250))
	}

	throw new Error(`Vite preview server did not answer at ${url} within ${timeoutMs / 1000}s`)
}

async function stopServer(pid: number) {
	treeKill(pid, "SIGTERM")
}

async function render(url: string, browser: BrowserContext, format = true) {
	console.log("\n⌛  Rendering", url)

	const page = await browser.newPage()

	await page.goto(url, { waitUntil: "networkidle" })
	const html = await page.content()

	await page.close()

	if (format) {
		return await prettier.format(html, { parser: "html" })
	} else {
		return html
	}
}

async function save(html: string, file: string) {
	console.log("✅  Saving File", file)

	fs.mkdirSync(path.dirname(file), { recursive: true })
	fs.writeFileSync(file, html, "utf-8")
}

(async function () {
	let pid = -1

	try {
		pid = await startServer(VITE_PREVIEW_PORT)

		const browser = await chromium.launch()
		const context = await browser.newContext(BROWSER_CONTEXT)

		// Static Routes
		for (const route of STATIC_ROUTES) {
			const url = `http://localhost:${VITE_PREVIEW_PORT}${route}`

			const html = await render(url, context, true)
			const outPath = path.join(OUTPUT_DIR, route === "/" ? "" : route, "index.html")

			await save(html, outPath)
		}

		// Dynamic Routes (Blog Posts)
		const postIndex = path.resolve(path.join("public", "posts", "index.json"))
		const posts: {
			file: string
			title: string
			description?: string
			slug: string
			author: string
			created: string
			updated?: string
		}[] = JSON.parse(fs.readFileSync(postIndex, "utf-8"))

		for (const post of posts) {
			const [ year, month ] = post.created.split("T")[0].split("-")
			const encodedSlug = encodeURIComponent(post.slug)
			const url = `http://localhost:${VITE_PREVIEW_PORT}/beitraege/${year}/${month}/${encodedSlug}`

			const html = await render(url, context, true)
			// Apache's .htaccess rewrite checks the URL-decoded path on disk, so the folder uses the raw slug
			const outPath = path.join(OUTPUT_DIR, "beitraege", `${year}`, `${month}`, post.slug, "index.html")

			await save(html, outPath)
		}

		await browser.close()
	} finally {
		if (pid !== -1) {
			await stopServer(pid)
		}
	}
})().catch(err => {
	console.error(err)
	process.exit(1)
})

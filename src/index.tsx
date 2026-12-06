import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Helmet, HelmetProvider } from "react-helmet-async"
import { registerSW } from "virtual:pwa-register"
import Router from "./router"


// Service Worker Registration
// https://vite-pwa-org.netlify.app/guide/auto-update.html
registerSW({
	immediate: true,
	onRegisteredSW: (_, registration) => {
		if (registration) {
			setInterval(() => registration.update(), 60 * 60 * 1000)
		}
	}
})

// Static fallbacks from index.html (marked data-rh) would otherwise sit next to the tags Helmet renders
document.head.querySelectorAll("[data-rh]").forEach(element => element.remove())

const container = document.getElementById("root")!
const root = createRoot(container)

root.render(
	<StrictMode>
		<HelmetProvider>
			<Helmet
				titleTemplate="%s | Tesla Stammtisch Regensburg"
				htmlAttributes={{ lang: "de" }}
				titleAttributes={{ lang: "de" }}
				defaultTitle="Tesla Stammtisch Regensburg"
			>
				<meta name="description" content="Der Regensburger Tesla Stammtisch" />
			</Helmet>

			<Router />
		</HelmetProvider>
	</StrictMode>
)

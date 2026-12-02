export type Season = "christmas" | "newyear" | null

const SEASONS: Season[] = [ "christmas", "newyear" ]


/** Christmas: 01.12.–31.12., New Year: 01.01. (visitor's local time) */
export function getSeason(date = new Date()): Season {
	// Dev only (stripped from production builds): force a season with ?season=christmas
	if (import.meta.env.DEV) {
		const forced = new URLSearchParams(window.location.search).get("season") as Season
		if (SEASONS.includes(forced)) return forced
	}

	// Pre-rendered pages for crawlers (ssg.ts, driven by Playwright) stay undecorated all year
	if (navigator.webdriver) return null

	if (date.getMonth() === 11) return "christmas"
	if (date.getMonth() === 0 && date.getDate() === 1) return "newyear"
	return null
}

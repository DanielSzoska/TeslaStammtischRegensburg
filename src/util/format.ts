export function formatDate(date: Date, time = false) {
	const options: Intl.DateTimeFormatOptions = {
		weekday: "long",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		// fixed zone: post dates are parsed as UTC midnight and must not shift a day for visitors west of UTC
		timeZone: "Europe/Berlin",
		...(time && { hour: "2-digit", minute: "2-digit" })
	}

	return date.toLocaleString("de-DE", options)
}

const timeFormat = new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" })

/** "Freitag, 04.12.2026, 18:00 – 22:00 Uhr"; spans over several days repeat the full date at the end. */
export function formatDateRange(start: Date, end: Date) {
	const startDay = formatDate(start)
	const endDay = formatDate(end)

	if (startDay === endDay) {
		return `${startDay}, ${timeFormat.format(start)} – ${timeFormat.format(end)} Uhr`
	}

	return `${startDay}, ${timeFormat.format(start)} Uhr – ${endDay}, ${timeFormat.format(end)} Uhr`
}

export function stripFrontmatter(markdown: string): string {
	const match = markdown.match(/^---\s*[\s\S]*?\s*---\s*/)
	return match ? markdown.slice(match[0].length).trimStart() : markdown
}

export const isValidYear = (year?: string) => {
	if (!year) return false
	const num = Number(year)

	return (
		Number.isInteger(num) &&
		year.length === 4 &&
		num >= 2000
	)
}

export const isValidMonth = (month?: string) => {
	if (!month) return false
	const num = Number(month)

	return (
		Number.isInteger(num) &&
		month.length === 2 &&
		num >= 1 &&
		num <= 12
	)
}

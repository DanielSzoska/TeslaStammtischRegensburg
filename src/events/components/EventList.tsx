import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import ICAL from "ical.js"
import { useMemo } from "react"
import { LoadingState, useFetchText } from "../../util"
import { CalendarSubscribeButton, Event } from "./"


type Props = {
	file: `/${string}.ics`
}

function parseEvents(content: string) {
	const ics = ICAL.parse(content)
	const root = new ICAL.Component(ics)

	return root.getAllSubcomponents("vevent").map(component => new ICAL.Event(component))
}

export default function ({ file }: Props) {
	const { text, error: fetchError } = useFetchText(file)

	const { events, error } = useMemo(() => {
		if (fetchError || text === undefined) return { error: fetchError }

		try {
			return { events: parseEvents(text) }
		} catch (parseError) {
			return { error: parseError as Error }
		}
	}, [ text, fetchError ])

	const futureEvents = useMemo(() => events?.filter(event => event.endDate.toJSDate().getTime() > Date.now()), [ events ])

	if (!futureEvents) {
		return (
			<LoadingState error={error} />
		)
	}

	if (futureEvents.length === 0) {
		return (
			<Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
				<Typography>
					Die nächsten Termine stehen noch nicht fest – neue Termine folgen in Kürze.
				</Typography>

				<Typography variant="body2" color="text.secondary">
					Abonniere den Kalender, dann landen neue Termine automatisch in deinem Kalender.
				</Typography>

				<CalendarSubscribeButton />
			</Stack>
		)
	}

	return (
		<Stack spacing={3}>
			{futureEvents.map(event => (
				<Event key={event.uid} event={event} />
			))}
		</Stack>
	)
}

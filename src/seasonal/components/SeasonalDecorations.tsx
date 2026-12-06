import { useState } from "react"
import { Christmas } from "../christmas"
import { getSeason } from "../season"


/** Mounted once in the layout; renders the decorations of the current season, if any. */
export default function () {
	const [ season ] = useState(() => getSeason())

	if (season === "christmas") return <Christmas />
	return null
}

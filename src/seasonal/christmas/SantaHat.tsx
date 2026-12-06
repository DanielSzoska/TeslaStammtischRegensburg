import { useEffect } from "react"
import { useHeader } from "../util/useHeader"


const CHRISTMAS_LOGO = "/seasonal/logo-christmas.svg"

/** Swaps the header logo for the Santa-hat variant while mounted; restores the original afterwards. */
export default function () {
	const header = useHeader()

	useEffect(() => {
		const logo = header?.querySelector("img")
		if (!logo) return
		const original = logo.getAttribute("src")!
		logo.setAttribute("src", CHRISTMAS_LOGO)
		return () => logo.setAttribute("src", original)
	}, [ header ])

	return null
}

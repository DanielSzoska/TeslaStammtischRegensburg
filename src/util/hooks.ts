import useMediaQuery from "@mui/material/useMediaQuery"
import { useEffect, useState } from "react"


export const useTabletViewport = () => useMediaQuery("(max-width: 900px)")

export const useHandyViewport = () => useMediaQuery("(max-width: 599.95px)")

type FetchState = {
	text?: string
	error?: Error
}

/**
 * Loads a text resource. `text` stays undefined while loading; `error` is set when the request fails
 * or answers with a non-2xx status (the server's SPA fallback must not be mistaken for the resource).
 */
export const useFetchText = (url: string): FetchState => {
	const [ state, setState ] = useState<FetchState>({})

	useEffect(() => {
		let active = true

		fetch(url)
			.then(response => {
				if (!response.ok) throw new Error(`${response.status} ${response.statusText} (${url})`)
				return response.text()
			})
			.then(text => active && setState({ text }))
			.catch(error => active && setState({ error }))

		return () => {
			active = false
			setState({})
		}
	}, [ url ])

	return state
}

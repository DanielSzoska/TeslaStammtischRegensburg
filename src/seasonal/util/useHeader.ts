import { useSyncExternalStore } from "react"


// Header and nav are rendered by the layout and never replaced, so there is nothing to subscribe to.
// React re-reads the snapshot right after mounting, which picks the elements up once they exist.
const subscribe = () => () => {}

function useElement(selector: string) {
	return useSyncExternalStore(subscribe, () => document.querySelector<HTMLElement>(selector))
}

/** The page's <header> (logo + title), for decorations to portal into */
export const useHeader = () => useElement("header")

/** The sticky <nav>, for decorations to portal into */
export const useNav = () => useElement("nav")

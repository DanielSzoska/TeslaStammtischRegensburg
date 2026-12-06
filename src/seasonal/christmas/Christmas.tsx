import GlobalStyles from "@mui/material/GlobalStyles"
import useMediaQuery from "@mui/material/useMediaQuery"
import HeaderScene from "./HeaderScene"
import HeaderSky from "./HeaderSky"
import { KEYFRAMES } from "./keyframes"
import LightStrip from "./LightStrip"
import SantaHat from "./SantaHat"
import Snow from "./Snow"


// Winter is the dark season: dim the background photo so the snow reads well.
// --nav-clearance makes room for the light strip below the nav (see header NavGap).
const ROOT = {
	"html:root": {
		"--page-bg-color": "#0c0c0e",
		"--page-bg-opacity": "0.42",
		"--page-bg-filter": "saturate(0.75)",
		"--nav-clearance": "48px"
	}
}

export default function () {
	const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")

	return (
		<>
			<GlobalStyles styles={{ ...ROOT, ...KEYFRAMES }} />
			{!reducedMotion && <Snow />}
			<HeaderSky />
			<HeaderScene />
			<SantaHat />
			<LightStrip />
		</>
	)
}

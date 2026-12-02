import Box from "@mui/material/Box"
import { PAGE_BACKGROUND } from "../../theme"


const HEIGHT = "calc(var(--nav-clearance) + var(--nav-fade))"
const MASK = "linear-gradient(black var(--nav-clearance), transparent calc(var(--nav-clearance) + var(--nav-fade)))"

/**
 * Keeps scrolled content off the sticky nav: a strip below the nav repaints the page background
 * (a position:fixed copy, clipped to the strip), so content sliding underneath disappears.
 * Its lower part is masked with a gradient, so content dissolves instead of being cut off.
 * Sizes and background look come from CSS variables defined in the theme.
 */
export default function () {
	return (
		<Box aria-hidden sx={{ position: "absolute", top: "100%", left: 0, right: 0, height: HEIGHT, pointerEvents: "none", zIndex: -1, clipPath: "inset(0)", maskImage: MASK, WebkitMaskImage: MASK }}>
			<Box sx={{
				position: "fixed",
				inset: 0,
				backgroundColor: "var(--page-bg-color)",
				"&::before": { content: `""`, position: "absolute", inset: 0, background: `${PAGE_BACKGROUND} center / cover no-repeat`, opacity: "var(--page-bg-opacity)", filter: "var(--page-bg-filter)" }
			}} />
		</Box>
	)
}

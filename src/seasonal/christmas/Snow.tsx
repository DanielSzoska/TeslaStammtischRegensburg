import Box from "@mui/material/Box"
import { rand } from "../util/random"


const COUNT = 90
const GLYPHS = [ "❄", "❅", "❆" ]

/** Falling, spinning flakes behind the content (z-index -1: above the background photo, below everything else) */
export default function () {
	return (
		<Box aria-hidden sx={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: -1 }}>
			{Array.from({ length: COUNT }, (_, i) => (
				<Box
					key={i}
					component="span"
					className="xmas-anim"
					sx={{
						position: "absolute",
						top: 0,
						left: `${rand(i, 2) * 100}%`,
						fontSize: `${8 + rand(i, 1) * 18}px`,
						lineHeight: 1,
						color: "#fff",
						textShadow: "0 0 4px rgba(120,160,255,0.6), 0 0 1px rgba(0,0,0,0.5)",
						opacity: 0.55 + rand(i, 3) * 0.4,
						"--drift": `${(rand(i, 4) - 0.5) * 200}px`,
						"--spin": `${(rand(i, 7) > 0.5 ? 1 : -1) * (180 + rand(i, 8) * 360)}deg`,
						animation: `xmas-fall-spin ${12 + rand(i, 5) * 14}s linear ${-rand(i, 6) * 26}s infinite`
					}}
				>
					{GLYPHS[i % GLYPHS.length]}
				</Box>
			))}
		</Box>
	)
}

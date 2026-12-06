import Box from "@mui/material/Box"
import GlobalStyles from "@mui/material/GlobalStyles"
import { createPortal } from "react-dom"
import { rand } from "../util/random"
import { useHeader, useNav } from "../util/useHeader"


const SKY_TOP = "#0a0f1f"
const SKY_MID = "#141b30"
const SKY_BOTTOM = "#1a2240"
// Dark halo keeps text readable over the decorated sky (the title wraps over the scene on narrow screens)
const HALO = "0 0 4px rgba(6,9,22,0.95), 0 0 10px rgba(6,9,22,0.9), 0 0 22px rgba(6,9,22,0.75), 0 2px 2px rgba(0,0,0,0.9)"
const BOKEH_COLORS = [ "255,214,120", "255,170,90", "255,90,90", "255,245,220" ]

const STYLES = {
	"header.MuiAppBar-root > .MuiToolbar-root, nav.MuiAppBar-root > .MuiToolbar-root": { position: "relative", zIndex: 2 },
	"header.MuiAppBar-root .MuiTypography-root, nav.MuiAppBar-root .MuiButton-root": { textShadow: HALO },
	// The nav continues the header's sky, so the two read as one piece; its shadow only falls downwards
	"nav.MuiAppBar-root": {
		backgroundColor: `${SKY_BOTTOM} !important`,
		backgroundImage: `linear-gradient(180deg, ${SKY_MID} 0%, ${SKY_BOTTOM} 100%) !important`,
		boxShadow: "0 10px 14px -8px rgba(0,0,0,0.55) !important"
	}
}

function Stars({ count, shooting }: { count: number, shooting: boolean }) {
	return (
		<>
			{Array.from({ length: count }, (_, i) => {
				const size = rand(i, 3) > 0.85 ? 2.5 : 1.5
				return (
					<Box key={i} className="xmas-anim" sx={{
						position: "absolute", left: `${rand(i, 1) * 100}%`, top: `${rand(i, 2) * 85}%`, width: size, height: size, borderRadius: "50%", bgcolor: "#fff",
						boxShadow: size > 2 ? "0 0 4px 1px rgba(255,255,255,0.7)" : "none",
						animation: `xmas-breathe ${2 + rand(i, 4) * 4}s ease-in-out ${-rand(i, 5) * 6}s infinite`
					}} />
				)
			})}
			{shooting && <Box className="xmas-anim" sx={{
				position: "absolute", top: "12%", left: "-10%", width: 120, height: 2, borderRadius: 2, opacity: 0,
				background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9))",
				animation: "xmas-shooting 14s ease-in 3s infinite"
			}} />}
		</>
	)
}

/** Soft out-of-focus lights drifting in the sky, like a Christmas market at night */
function Bokeh({ count, seed }: { count: number, seed: number }) {
	return (
		<>
			{Array.from({ length: count }, (_, n) => {
				const i = n + seed
				const size = 14 + rand(i, 1) * 40
				const color = BOKEH_COLORS[i % BOKEH_COLORS.length]
				return (
					<Box key={i} className="xmas-anim" sx={{
						position: "absolute", left: `${rand(i, 2) * 100}%`, top: `${8 + rand(i, 3) * 70}%`, width: size, height: size, borderRadius: "50%",
						transform: "translate(-50%, -50%)",
						background: `radial-gradient(circle, rgba(${color},0.55) 0%, rgba(${color},0.25) 55%, transparent 72%)`,
						filter: `blur(${1 + rand(i, 4) * 3}px)`,
						animation: `xmas-bokeh ${9 + rand(i, 5) * 10}s ease-in-out ${-rand(i, 6) * 10}s infinite alternate`
					}} />
				)
			})}
		</>
	)
}

const LAYER = { position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 } as const

/** Night sky with stars and bokeh behind the header, continued into the nav */
export default function () {
	const header = useHeader()
	const nav = useNav()

	return (
		<>
			<GlobalStyles styles={STYLES} />
			{header && createPortal(
				<Box aria-hidden sx={{ ...LAYER, background: `linear-gradient(180deg, ${SKY_TOP} 0%, ${SKY_MID} 100%)` }}>
					<Stars count={90} shooting />
					<Bokeh count={22} seed={0} />
				</Box>,
				header
			)}
			{nav && createPortal(
				<Box aria-hidden sx={LAYER}>
					<Stars count={50} shooting={false} />
					<Bokeh count={6} seed={50} />
				</Box>,
				nav
			)}
		</>
	)
}

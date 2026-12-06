import Box from "@mui/material/Box"
import GlobalStyles from "@mui/material/GlobalStyles"
import { createPortal } from "react-dom"
import { sparks } from "../util/interaction"
import { rand } from "../util/random"
import { useHeader } from "../util/useHeader"


type Gift = { width: number, height: number, color: string, ribbon: string }

const GIFTS_LEFT: Gift[] = [ { width: 54, height: 42, color: "#c8102e", ribbon: "#f3d27a" }, { width: 40, height: 34, color: "#1f6b8f", ribbon: "#ffffff" } ]
const GIFTS_RIGHT: Gift[] = [ { width: 36, height: 30, color: "#e8b923", ribbon: "#c8102e" }, { width: 56, height: 46, color: "#6b2fa0", ribbon: "#f3d27a" }, { width: 42, height: 32, color: "#c8102e", ribbon: "#ffffff" } ]
const CONFETTI = [ "#ff3b3b", "#ffd23b", "#3bff6e", "#3bb8ff", "#ff7bdc" ]
const TREE_LIGHTS = [ "#ff3b3b", "#ffd23b", "#3bb8ff", "#ff7bdc", "#ff9a3b" ]

const RIBBON = { content: `""`, position: "absolute", left: "50%", top: 0, bottom: 0, width: 6, ml: "-3px" } as const

/** Hover lifts the lid, click pops it with confetti */
function Present({ gift }: { gift: Gift }) {
	const { width, height, color, ribbon } = gift
	return (
		<Box
			onClick={event => {
				const lid = event.currentTarget.querySelector<HTMLElement>(".lid")!
				lid.animate([ { transform: "translateY(0) rotate(0)" }, { transform: "translateY(-34px) rotate(-25deg)" }, { transform: "translateY(0) rotate(0)" } ], { duration: 900, easing: "cubic-bezier(.3,1.4,.5,1)" })
				for (const confetti of CONFETTI) sparks(lid, confetti)
			}}
			sx={{ position: "relative", width, height: height + 10, cursor: "pointer", pointerEvents: "auto", "&:hover .lid": { transform: "translateY(-6px) rotate(-4deg)" } }}
		>
			<Box className="lid" sx={{
				position: "absolute", top: 0, left: -3, right: -3, height: 10, bgcolor: color, filter: "brightness(1.15)", borderRadius: "2px", transition: "transform 0.2s", zIndex: 1,
				"&::before": { ...RIBBON, bgcolor: ribbon },
				"&::after": { content: `""`, position: "absolute", left: "50%", top: -9, width: 18, height: 10, ml: "-9px", borderRadius: "50% 50% 0 0", border: `3px solid ${ribbon}`, borderBottom: "none" }
			}} />
			<Box sx={{ position: "absolute", top: 10, left: 0, right: 0, bottom: 0, bgcolor: color, borderRadius: "0 0 2px 2px", boxShadow: "inset -6px 0 0 rgba(0,0,0,0.18)", "&::before": { ...RIBBON, bgcolor: ribbon } }} />
		</Box>
	)
}

/** Decorated tree with twinkling lights; hover/click the star for a sparkle */
function Tree() {
	const lights = Array.from({ length: 16 }, (_, i) => {
		const y = 30 + Math.floor(i / 4) * 20 + rand(i, 1) * 6
		const half = 6 + (y - 10) * 0.42
		return { x: 50 - half + (rand(i, 2) * 0.8 + 0.1) * half * 2, y, color: TREE_LIGHTS[i % TREE_LIGHTS.length], i }
	})
	return (
		<Box sx={{ position: "relative", width: 92, height: 118 }}>
			<svg viewBox="0 0 100 128" width={92} height={118} style={{ position: "absolute", inset: 0 }}>
				<rect x={44} y={108} width={12} height={20} fill="#4a3320" />
				<polygon points="50,10 74,48 26,48" fill="#1f6b35" />
				<polygon points="50,28 84,76 16,76" fill="#1c6130" />
				<polygon points="50,50 94,108 6,108" fill="#18562b" />
				<path d="M30 46 Q50 56 70 44 M22 74 Q50 86 80 72 M14 104 Q50 118 88 102" stroke="#e8b923" strokeWidth={1.6} fill="none" opacity={0.8} />
				{lights.map(({ x, y, color, i }) => (
					<circle key={i} className="xmas-anim" cx={x} cy={y} r={2.6} fill={color} style={{ filter: `drop-shadow(0 0 3px ${color})`, animation: `xmas-twinkle ${1.4 + rand(i, 3) * 2}s ease-in-out ${-rand(i, 4) * 3}s infinite` }} />
				))}
			</svg>
			<Box
				onClick={event => { for (const color of [ "#ffe680", "#ffffff", "#ffd23b" ]) sparks(event.currentTarget, color) }}
				sx={{ position: "absolute", left: "50%", top: -6, width: 26, height: 26, ml: "-13px", cursor: "pointer", pointerEvents: "auto", "&:hover svg": { transform: "scale(1.2) rotate(10deg)" } }}
			>
				<svg viewBox="0 0 24 24" width={26} height={26} className="xmas-anim" style={{ transition: "transform 0.25s", filter: "drop-shadow(0 0 6px #ffd23b)", animation: "xmas-breathe 3s ease-in-out infinite" }}>
					<polygon points="12,1 15,9 23,9 16.5,14 19,22 12,17 5,22 7.5,14 1,9 9,9" fill="#ffd84d" />
				</svg>
			</Box>
		</Box>
	)
}

// The logo/title row spans the full width above the scene: let pointer events through its empty parts
const PASS_THROUGH = {
	"header.MuiAppBar-root > .MuiToolbar-root, header.MuiAppBar-root > .MuiToolbar-root > *": { pointerEvents: "none" },
	"header.MuiAppBar-root > .MuiToolbar-root > * > *": { pointerEvents: "auto" }
}

const CORNER = { position: "absolute", bottom: 0, display: "flex", alignItems: "flex-end", gap: "4px" } as const

/** Tree with presents (left) and a present stack (right) at the bottom of the header */
export default function () {
	const header = useHeader()
	if (!header) return null

	return <>
		<GlobalStyles styles={PASS_THROUGH} />
		{createPortal(
		<Box aria-hidden sx={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}>
			<Box sx={{ ...CORNER, left: "5%", gap: "6px" }}>
				<Tree />
				{GIFTS_LEFT.map((gift, i) => <Present key={i} gift={gift} />)}
			</Box>
			<Box sx={{ ...CORNER, right: "4%" }}>
				{GIFTS_RIGHT.map((gift, i) => <Present key={i} gift={gift} />)}
			</Box>
		</Box>,
		header
	)}
	</>
}

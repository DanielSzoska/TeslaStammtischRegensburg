import Box from "@mui/material/Box"
import { CSSProperties, useState } from "react"
import { createPortal } from "react-dom"
import { sparks, swing } from "../util/interaction"
import { rand } from "../util/random"
import { useNav } from "../util/useHeader"


const SEGMENT = 150
const SAG = 14
const BULBS = 5
const COLORS = [ "#ff3b3b", "#ffd23b", "#3bff6e", "#3bb8ff", "#ff7bdc", "#ff9a3b" ]
const SOCKET: CSSProperties = { width: 5, height: 4, background: "#2a2a2a", borderRadius: 1, margin: "0 auto" }

function bulbStyle(index: number, color: string): CSSProperties {
	return {
		width: 9,
		height: 14,
		borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
		background: `radial-gradient(circle at 40% 35%, #fff 0%, ${color} 35%, ${color} 100%)`,
		boxShadow: `0 0 8px 2px ${color}, 0 0 18px 4px ${color}66`,
		transition: "background 0.3s, box-shadow 0.3s",
		animation: `xmas-twinkle ${1.6 + rand(index, 1) * 2.6}s ease-in-out ${-rand(index, 2) * 4}s infinite`
	}
}

type BulbProps = { index: number, shift: number, onClick: () => void }

/** Swings when brushed, cycles colour with a spark burst when clicked */
function Bulb({ index, shift, onClick }: BulbProps) {
	const color = COLORS[(index + shift) % COLORS.length]
	return (
		<Box
			onPointerEnter={event => swing(event.currentTarget, event.movementX || 1)}
			onClick={event => {
				onClick()
				swing(event.currentTarget, 1, 0.6)
				sparks(event.currentTarget, COLORS[(index + shift + 1) % COLORS.length])
			}}
			sx={{ position: "relative", padding: "0 6px 6px", transformOrigin: "50% 0", cursor: "pointer", pointerEvents: "auto", "&:hover > .xmas-anim": { filter: "brightness(1.5)", animationPlayState: "paused", opacity: 1 } }}
		>
			<div style={SOCKET} />
			<div className="xmas-anim" style={bulbStyle(index, color)} />
		</Box>
	)
}

/** One swag of wire with its bulbs */
function Segment({ offset, shifts, onBulbClick }: { offset: number, shifts: Record<number, number>, onBulbClick: (index: number) => void }) {
	return (
		<Box sx={{ position: "relative", flex: `0 0 ${SEGMENT}px`, height: SAG * 2 + 26 }}>
			<svg width={SEGMENT} height={SAG * 2 + 4} style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
				<path d={`M0 0 Q ${SEGMENT / 2} ${SAG * 2} ${SEGMENT} 0`} fill="none" stroke="#14301a" strokeWidth={2} />
			</svg>
			{Array.from({ length: BULBS }, (_, b) => {
				const t = (b + 0.5) / BULBS
				const index = offset * BULBS + b
				return (
					<Box key={b} sx={{ position: "absolute", left: SEGMENT * t, top: 4 * SAG * t * (1 - t), transform: "translateX(-50%)" }}>
						<Bulb index={index} shift={shifts[index] ?? 0} onClick={() => onBulbClick(index)} />
					</Box>
				)
			})}
		</Box>
	)
}

/** Classic multicolour light strip hanging below the sticky nav (portaled into it, so the header code stays untouched) */
export default function () {
	const nav = useNav()
	const [ shifts, setShifts ] = useState<Record<number, number>>({})

	if (!nav) return null

	// iOS reports the portrait width even in landscape: use the longer side so rotating never leaves a gap
	const segments = Math.ceil(Math.max(window.screen.width, window.screen.height) / SEGMENT) + 1
	const onBulbClick = (index: number) => setShifts(current => ({ ...current, [index]: (current[index] ?? 0) + 1 }))

	return createPortal(
		<Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, top: "100%", display: "flex", justifyContent: "center", overflowX: "clip", overflowY: "visible", pointerEvents: "none", zIndex: 3 }}>
			{Array.from({ length: segments }, (_, s) => <Segment key={s} offset={s} shifts={shifts} onBulbClick={onBulbClick} />)}
		</Box>,
		nav
	)
}

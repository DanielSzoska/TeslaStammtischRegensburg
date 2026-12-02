export const KEYFRAMES = {
	"@keyframes xmas-fall-spin": {
		from: { transform: "translate3d(0, -10vh, 0) rotate(0deg)" },
		to: { transform: "translate3d(var(--drift), 110vh, 0) rotate(var(--spin))" }
	},
	"@keyframes xmas-twinkle": {
		"0%, 100%": { opacity: 1, filter: "brightness(1.15)" },
		"50%": { opacity: 0.4, filter: "brightness(0.7)" }
	},
	"@keyframes xmas-breathe": {
		"0%, 100%": { opacity: 1 },
		"50%": { opacity: 0.35 }
	},
	"@keyframes xmas-shooting": {
		"0%": { transform: "translate(0, 0) rotate(12deg)", opacity: 0 },
		"1%": { opacity: 1 },
		"6%": { transform: "translate(55vw, 110px) rotate(12deg)", opacity: 0 },
		"100%": { transform: "translate(55vw, 110px) rotate(12deg)", opacity: 0 }
	},
	"@keyframes xmas-bokeh": {
		from: { transform: "translate(-50%, -50%) translate(-12px, 6px) scale(0.85)", opacity: 0.5 },
		to: { transform: "translate(-50%, -50%) translate(12px, -6px) scale(1.1)", opacity: 1 }
	},
	"@media (prefers-reduced-motion: reduce)": {
		".xmas-anim": { animation: "none !important" }
	}
}

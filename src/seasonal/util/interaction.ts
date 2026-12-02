const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Pendulum swing for anything hanging from its top edge; direction follows the pointer. */
export function swing(element: HTMLElement, direction: number, strength = 1) {
	if (reducedMotion() || element.getAnimations().some(animation => animation.id === "swing")) return
	const a = 22 * strength * (direction < 0 ? -1 : 1)
	const animation = element.animate(
		[ 0, a, -a * 0.6, a * 0.35, -a * 0.15, 0 ].map(deg => ({ transform: `rotate(${deg}deg)` })),
		{ duration: 1600, easing: "ease-out" }
	)
	animation.id = "swing"
}

/** Small spark burst at the element's centre. */
export function sparks(element: HTMLElement, color: string) {
	if (reducedMotion()) return
	for (let i = 0; i < 10; i++) {
		const spark = document.createElement("span")
		const angle = (i / 10) * Math.PI * 2 + Math.random() * 0.4
		const distance = 18 + Math.random() * 16
		Object.assign(spark.style, {
			position: "absolute", left: "50%", top: "60%", width: "4px", height: "4px", marginLeft: "-2px", marginTop: "-2px",
			borderRadius: "50%", background: color, boxShadow: `0 0 6px 2px ${color}`, pointerEvents: "none"
		})
		element.appendChild(spark)
		spark.animate(
			[ { transform: "translate(0, 0) scale(1)", opacity: 1 }, { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 10}px) scale(0.2)`, opacity: 0 } ],
			{ duration: 550 + Math.random() * 250, easing: "cubic-bezier(.2,.7,.4,1)" }
		).onfinish = () => spark.remove()
	}
}

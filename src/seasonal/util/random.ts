/** Deterministic pseudo-random in [0, 1) — keeps render pure and layouts stable across renders. */
export function rand(index: number, salt = 0) {
	const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453
	return x - Math.floor(x)
}

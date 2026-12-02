import Box from "@mui/material/Box"
import CircularProgress from "@mui/material/CircularProgress"
import Container from "@mui/material/Container"
import Paper from "@mui/material/Paper"
import { useMemo } from "react"
import { useParams } from "react-router"
import { ViewNotFound } from "../../404"
import { useHandyViewport } from "../../util"
import { Post, PostHelmet } from "../components"
import { usePostIndex } from "../hooks"


export default function () {
	const handy = useHandyViewport()

	// route params arrive URL-decoded, index.json holds the raw slug
	const { year, month, slug } = useParams()

	const index = usePostIndex()
	const post = useMemo(() => index?.find(metadata => {
		if (new Date(metadata.created).getUTCFullYear() !== Number(year)) return false
		if (String(new Date(metadata.created).getUTCMonth() + 1).padStart(2, "0") !== month) return false
		if (metadata.slug !== slug) return false

		return true
	}), [ index, year, month, slug ])

	// index loaded but no matching post
	if (index && !post) {
		return (
			<ViewNotFound />
		)
	}

	if (!post) {
		return (
			<Container maxWidth="lg">
				<Box component={Paper} sx={{ padding: "2rem" }}>
					<Box sx={{ minHeight: "200px", display: "flex", justifyContent: "center", alignItems: "center" }}>
						<CircularProgress size={65} />
					</Box>
				</Box>
			</Container>
		)
	}

	return (
		<Container maxWidth="lg">
			<PostHelmet metadata={post} />

			<Box component={Paper} sx={{ padding: handy ? "0.5rem" : "2rem" }}>
				<Post metadata={post} />
			</Box>
		</Container>
	)
}

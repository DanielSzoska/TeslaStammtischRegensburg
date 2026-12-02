import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Paper from "@mui/material/Paper"
import { useMemo } from "react"
import { Helmet } from "react-helmet-async"
import { PostList, usePostIndex } from "../../posts"
import { LoadingState, useHandyViewport } from "../../util"


export default function () {
	const handy = useHandyViewport()
	const { index, error } = usePostIndex()
	const posts = useMemo(() => index?.slice(0, 3) ?? [], [ index ])

	return (
		<Container maxWidth="lg">
			<Helmet>
				<title>Neueste Beiträge</title>
				<link rel="canonical" href="https://tesla-stammtisch-regensburg.de/" />
			</Helmet>

			<Box component={Paper} sx={{ padding: handy ? "0.5rem" : "2rem" }}>
				{index ? <PostList posts={posts} /> : <LoadingState error={error} />}
			</Box>
		</Container>
	)
}

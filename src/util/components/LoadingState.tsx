import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import CircularProgress from "@mui/material/CircularProgress"


type Props = {
	error?: Error
}

/** Spinner while loading, or an error message with a retry button once loading failed. */
export default function ({ error }: Props) {
	if (error) {
		console.error(error)

		return (
			<Alert
				severity="error"
				variant="outlined"
				action={<Button color="inherit" variant="text" onClick={() => window.location.reload()}>Erneut versuchen</Button>}
			>
				Die Inhalte konnten nicht geladen werden. Bitte prüfe deine Internetverbindung.
			</Alert>
		)
	}

	return (
		<Box sx={{ minHeight: "200px", display: "flex", justifyContent: "center", alignItems: "center" }}>
			<CircularProgress size={65} />
		</Box>
	)
}

import { useMemo } from "react"
import { stripFrontmatter, useFetchText } from "../util"
import { PostMetadata, PostMetadataIndex } from "./types"


export const usePostIndex = (): { index?: PostMetadataIndex, error?: Error } => {
	const { text, error } = useFetchText("/posts/index.json")

	return useMemo(() => {
		if (error || text === undefined) return { error }

		try {
			return { index: JSON.parse(text) }
		} catch (parseError) {
			return { error: parseError as Error }
		}
	}, [ text, error ])
}

export const usePostContent = (metadata: PostMetadata): { content?: string, error?: Error } => {
	const { text, error } = useFetchText(`/posts/${metadata.file}`)
	const content = useMemo(() => text === undefined ? undefined : stripFrontmatter(text), [ text ])

	return { content, error }
}

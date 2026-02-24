import { fetchGraphQL } from './client'
import { GET_ALL_POSTS } from './queries'
import type { PostsResponse, Connection, Post } from '@/types/wordpress'

export async function getPaginatedPosts(
    options: {
        postsPerPage?: number
        cursor?: string
        categorySlug?: string
    } = {}
): Promise<Connection<Post>> {
    const { postsPerPage = 12, cursor, categorySlug } = options

    const variables: any = {
        first: postsPerPage,
    }

    if (cursor) {
        variables.after = cursor
    }

    if (categorySlug) {
        variables.categorySlug = categorySlug
    }

    const data = await fetchGraphQL<PostsResponse>(
        GET_ALL_POSTS,
        variables,
        { revalidate: 3600, tags: ['posts'] }
    )

    return data.posts
}
const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || ''

if (!endpoint && process.env.NODE_ENV === 'production') {
    throw new Error('NEXT_PUBLIC_WORDPRESS_API_URL must be defined in production')
}

export async function fetchGraphQL<T>(
    query: string,
    variables?: Record<string, any>,
    options: {
        requireAuth?: boolean
        revalidate?: number | false
        tags?: string[] // ← Les tags pour la revalidation
    } = {}
): Promise<T> {
    const {requireAuth = false, revalidate, tags = []} = options

    try {
        // Configuration du cache avec tags pour fetch
        const fetchOptions: RequestInit = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(requireAuth && process.env.WORDPRESS_AUTH_REFRESH_TOKEN && {
                    Authorization: `Bearer ${process.env.WORDPRESS_AUTH_REFRESH_TOKEN}`
                })
            },
            body: JSON.stringify({ query, variables }),
            next: {
                ...(revalidate !== undefined && {revalidate}),
                ...(tags.length > 0 && {tags}),
            },
        }

        const response = await fetch(endpoint, fetchOptions)

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
        }

        const json = await response.json()

        if (json.errors) {
            console.error('GraphQL Errors:', json.errors)
            throw new Error(json.errors[0]?.message || 'GraphQL query failed')
        }

        return json.data as T
    } catch (error: any) {
        console.error('GraphQL Error:', {
            message: error.message,
            response: error.response,
            query: query.substring(0, 200),
        })
        throw error
    }
}
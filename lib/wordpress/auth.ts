interface AuthTokens {
    token: string
    refreshToken: string
}

const LOGIN_MUTATION = `
  mutation LoginUser($username: String!, $password: String!) {
    login(input: { username: $username, password: $password }) {
      authToken
      refreshToken
      user {
        id
        name
        email
      }
    }
  }
`

const REFRESH_TOKEN_MUTATION = `
  mutation RefreshToken($refreshToken: String!) {
    refreshJwtAuthToken(input: { jwtRefreshToken: $refreshToken }) {
      authToken
    }
  }
`

let cachedToken: string | null = null
let tokenExpiry: number | null = null

export async function getAuthToken(): Promise<string | null> {
    // Vérifier le cache
    if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
        return cachedToken
    }

    // Utiliser le refresh token
    if (process.env.WORDPRESS_AUTH_REFRESH_TOKEN) {
        const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_API_URL

        if (!endpoint) {
            throw new Error('NEXT_PUBLIC_WORDPRESS_API_URL is not defined')
        }

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    query: REFRESH_TOKEN_MUTATION,
                    variables: {
                        refreshToken: process.env.WORDPRESS_AUTH_REFRESH_TOKEN,
                    },
                }),
                cache: 'no-store', // Ne pas cacher les tokens
            })

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`)
            }

            const { data, errors } = await response.json()

            if (errors || !data?.refreshJwtAuthToken?.authToken) {
                console.error('Token refresh errors:', errors)
                throw new Error('Token refresh failed')
            }

            cachedToken = data.refreshJwtAuthToken.authToken
            tokenExpiry = Date.now() + 5 * 60 * 1000 // 5 minutes

            return cachedToken
        } catch (error) {
            console.error('Auth error:', error)
            throw error
        }
    }

    return null
}
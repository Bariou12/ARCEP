export interface PaginationOptions {
    postsPerPage?: number
    cursor?: string
    direction?: 'forward' | 'backward'
}

export interface SearchParams {
    page?: string
    cursor?: string
    category?: string
    tag?: string
    search?: string
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error'
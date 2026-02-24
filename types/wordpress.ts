// Types de pagination
export interface PageInfo {
    hasNextPage: boolean
    hasPreviousPage: boolean
    startCursor: string | null
    endCursor: string | null
    total?: number
}

export interface Edge<T> {
    cursor: string
    node: T
}

export interface Connection<T> {
    edges: Edge<T>[]
    nodes: T[]
    pageInfo: PageInfo
}

// Types pour les images
export interface MediaItem {
    id: string
    sourceUrl: string
    altText: string
    title?: string
    mediaDetails?: {
        width: number
        height: number
    }
}

// Types pour les auteurs
export interface Author {
    node: {
        id: string
        name: string
        firstName?: string
        lastName?: string
        email?: string
        description?: string
        avatar?: {
            url: string
        }
    }
}

// Types pour les catégories
export interface Category {
    id: string
    name: string
    slug: string
    description?: string
    count?: number
}

// Types pour les tags
export interface Tag {
    id: string
    name: string
    slug: string
}

// Types SEO (Yoast)
export interface SEO {
    title: string
    metaDesc: string
    canonical?: string
    metaRobotsNoindex?: string
    metaRobotsNofollow?: string
    opengraphTitle?: string
    opengraphDescription?: string
    opengraphImage?: {
        sourceUrl: string
    }
    twitterTitle?: string
    twitterDescription?: string
    twitterImage?: {
        sourceUrl: string
    }
    schema?: {
        raw: string
    }
}

// Types pour les posts
export interface Post {
    id: string
    databaseId: number
    title: string
    slug: string
    content: string
    excerpt: string
    date: string
    modified: string
    status: string
    featuredImage?: {
        node: MediaItem
    }
    author: Author
    categories: {
        nodes: Category[]
    }
    tags?: {
        nodes: Tag[]
    }
    seo?: SEO
}

// Types pour les pages
export interface Page {
    id: string
    databaseId: number
    title: string
    slug: string
    content: string
    date: string
    modified: string
    featuredImage?: {
        node: MediaItem
    }
    seo?: SEO
}

// Types pour les menus
export interface MenuItem {
    id: string
    label: string
    url: string
    path: string
    target?: string
    parentId?: string
    cssClasses?: string[]
    children?: MenuItem[]
}

export interface Menu {
    id: string
    name: string
    menuItems: {
        nodes: MenuItem[]
    }
}

// Types pour les options du site
export interface SiteSettings {
    title: string
    description: string
    url: string
}

// Types de réponse GraphQL
export interface PostsResponse {
    posts: Connection<Post>
}

export interface PostResponse {
    post: Post
}

export interface PageResponse {
    page: Page
}

export interface MenuResponse {
    menu: Menu
}

export interface CategoriesResponse {
    categories: {
        nodes: Category[]
    }
}
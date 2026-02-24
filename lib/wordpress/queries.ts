import {
    IMAGE_FRAGMENT,
    SEO_FRAGMENT,
    AUTHOR_FRAGMENT,
    CATEGORY_FRAGMENT,
    POST_CARD_FRAGMENT,
} from './fragments'

// POSTS QUERIES
export const GET_ALL_POSTS = `
  ${IMAGE_FRAGMENT}
  ${AUTHOR_FRAGMENT}
  ${CATEGORY_FRAGMENT}
  ${POST_CARD_FRAGMENT}
  
  query GetAllPosts(
    $first: Int = 10
    $after: String
  ) {
    posts(
      first: $first
      after: $after
      where: { orderby: { field: DATE, order: DESC } }
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        cursor
        node {
          ...PostCardFragment
        }
      }
      nodes {
        ...PostCardFragment
      }
    }
  }
`

export const GET_POST_BY_SLUG = `
  ${IMAGE_FRAGMENT}
  ${AUTHOR_FRAGMENT}
  ${CATEGORY_FRAGMENT}
  ${SEO_FRAGMENT}
  
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      databaseId
      title
      slug
      content
      excerpt
      date
      modified
      status
      featuredImage {
        node {
          ...ImageFragment
        }
      }
      author {
        node {
          ...AuthorFragment
        }
      }
      categories {
        nodes {
          ...CategoryFragment
        }
      }
      tags {
        nodes {
          id
          name
          slug
        }
      }
      seo {
        ...SEOFragment
      }
    }
  }
`

export const GET_ALL_POST_SLUGS = `
  query GetAllPostSlugs {
    posts(first: 10000) {
      nodes {
        slug
      }
    }
  }
`

// PAGES QUERIES
export const GET_PAGE_BY_SLUG = `
  ${IMAGE_FRAGMENT}
  ${SEO_FRAGMENT}
  
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      databaseId
      title
      slug
      content
      date
      modified
      featuredImage {
        node {
          ...ImageFragment
        }
      }
      seo {
        ...SEOFragment
      }
    }
  }
`

export const GET_ALL_PAGE_SLUGS = `
  query GetAllPageSlugs {
    pages(first: 10000) {
      nodes {
        slug
      }
    }
  }
`

// CATEGORIES QUERIES
export const GET_ALL_CATEGORIES = `
  ${CATEGORY_FRAGMENT}
  
  query GetAllCategories {
    categories(first: 100, where: { hideEmpty: true }) {
      nodes {
        ...CategoryFragment
      }
    }
  }
`

export const GET_POSTS_BY_CATEGORY = `
  ${IMAGE_FRAGMENT}
  ${AUTHOR_FRAGMENT}
  ${CATEGORY_FRAGMENT}
  ${POST_CARD_FRAGMENT}
  
  query GetPostsByCategory(
    $categorySlug: String!
    $first: Int = 10
    $after: String
  ) {
    category(id: $categorySlug, idType: SLUG) {
      id
      name
      slug
      description
      posts(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            ...PostCardFragment
          }
        }
        nodes {
          ...PostCardFragment
        }
      }
    }
  }
`

// MENU QUERIES
export const GET_MENU_BY_LOCATION = `
  query GetMenuByLocation($location: MenuLocationEnum!) {
    menu(id: $location, idType: LOCATION) {
      id
      name
      menuItems {
        nodes {
          id
          label
          url
          path
          target
          parentId
          cssClasses
        }
      }
    }
  }
`

// SEARCH QUERY
export const SEARCH_POSTS = `
  ${IMAGE_FRAGMENT}
  ${AUTHOR_FRAGMENT}
  ${POST_CARD_FRAGMENT}
  
  query SearchPosts(
    $search: String!
    $first: Int = 10
    $after: String
  ) {
    posts(
      where: { search: $search }
      first: $first
      after: $after
    ) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          ...PostCardFragment
        }
      }
    }
  }
`

// SITE SETTINGS
export const GET_SITE_SETTINGS = `
  query GetSiteSettings {
    generalSettings {
      title
      description
      url
    }
  }
`
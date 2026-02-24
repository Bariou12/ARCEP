export const IMAGE_FRAGMENT = `
  fragment ImageFragment on MediaItem {
    id
    sourceUrl
    altText
    title
    mediaDetails {
      width
      height
    }
  }
`

export const SEO_FRAGMENT = `
  fragment SEOFragment on PostTypeSEO {
    title
    metaDesc
    canonical
    metaRobotsNoindex
    metaRobotsNofollow
    opengraphTitle
    opengraphDescription
    opengraphImage {
      sourceUrl
    }
    twitterTitle
    twitterDescription
    twitterImage {
      sourceUrl
    }
    schema {
      raw
    }
  }
`

export const AUTHOR_FRAGMENT = `
  fragment AuthorFragment on User {
    id
    name
    firstName
    lastName
    description
    avatar {
      url
    }
  }
`

export const CATEGORY_FRAGMENT = `
  fragment CategoryFragment on Category {
    id
    name
    slug
    description
    count
  }
`

export const POST_CARD_FRAGMENT = `
  fragment PostCardFragment on Post {
    id
    databaseId
    title
    slug
    excerpt
    date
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
  }
`
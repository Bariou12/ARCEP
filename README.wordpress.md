# Configuration WordPress Headless avec Next.js

Ce projet utilise WordPress en mode headless avec WPGraphQL pour le backend et Next.js pour le frontend.

## Prérequis WordPress

Installez les plugins suivants sur votre WordPress:

1. **WPGraphQL** (requis) - v1.14.0+
   - Active l'API GraphQL pour WordPress
   - https://wordpress.org/plugins/wp-graphql/

2. **WPGraphQL JWT Authentication** (optionnel - pour le contenu authentifié)
   - Permet l'authentification JWT pour les requêtes privées
   - https://github.com/wp-graphql/wp-graphql-jwt-authentication

3. **Yoast SEO** (recommandé)
   - Pour les métadonnées SEO
   - Nécessite WPGraphQL Yoast SEO Extension

## Configuration

### 1. Variables d'environnement

Copiez `.env.example` vers `.env.local`:

```bash
cp .env.example .env.local
```

Remplissez les variables:

```env
NEXT_PUBLIC_WORDPRESS_API_URL=https://votre-site.com/graphql
WORDPRESS_AUTH_REFRESH_TOKEN=votre-refresh-token
NEXT_PUBLIC_SITE_URL=http://localhost:3000
REVALIDATION_SECRET=votre-secret-aleatoire
```

### 2. Configuration WordPress

#### Activer CORS (si domaines différents)

Ajoutez dans `wp-config.php`:

```php
define('GRAPHQL_JWT_AUTH_SECRET_KEY', 'votre-cle-secrete');

// Autoriser les requêtes depuis votre domaine Next.js
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Credentials: true');
```

#### Obtenir le Refresh Token (optionnel)

Utilisez cette mutation GraphQL:

```graphql
mutation Login {
  login(input: {
    username: "votre-username"
    password: "votre-password"
  }) {
    refreshToken
    authToken
    user {
      id
      name
    }
  }
}
```

Le `refreshToken` est à placer dans `WORDPRESS_AUTH_REFRESH_TOKEN`.

### 3. Configuration des webhooks (revalidation on-demand)

Pour que WordPress déclenche une revalidation lors des mises à jour:

#### Plugins WordPress recommandés:
- **WPGraphQL Smart Cache** - Gère automatiquement l'invalidation
- **WP Webhooks** - Pour déclencher manuellement la revalidation

#### URL du webhook:
```
https://votre-site-nextjs.com/api/revalidate?secret=VOTRE_SECRET&tag=posts
```

**Tags disponibles:**
- `posts` - Invalide tous les articles
- `pages` - Invalide toutes les pages
- `categories` - Invalide les catégories

**Ou utilisez un path:**
```
https://votre-site-nextjs.com/api/revalidate?secret=VOTRE_SECRET&path=/blog/mon-article
```

## Structure du projet

```
lib/wordpress/
├── client.ts          # Client GraphQL avec cache Next.js
├── queries.ts         # Requêtes GraphQL
├── fragments.ts       # Fragments GraphQL réutilisables
├── pagination.ts      # Helpers de pagination
├── auth.ts           # Gestion de l'authentification JWT
└── utils.ts          # Utilitaires (images, dates, etc.)

types/
├── wordpress.ts      # Types TypeScript pour WordPress
└── global.ts         # Types globaux

components/wordpress/
└── wp-image.tsx      # Composant Image optimisé pour WordPress

app/api/revalidate/
└── route.ts          # Endpoint de revalidation
```

## Utilisation

### Récupérer tous les posts

```typescript
import { fetchGraphQL } from '@/lib/wordpress/client'
import { GET_ALL_POSTS } from '@/lib/wordpress/queries'
import type { PostsResponse } from '@/types/wordpress'

export default async function BlogPage() {
  const data = await fetchGraphQL<PostsResponse>(
    GET_ALL_POSTS,
    { first: 10 },
    {
      revalidate: 3600, // Cache 1 heure
      tags: ['posts']   // Tag pour revalidation
    }
  )

  return (
    <div>
      {data.posts.nodes.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: post.excerpt }} />
        </article>
      ))}
    </div>
  )
}
```

### Afficher un post unique

```typescript
import { fetchGraphQL } from '@/lib/wordpress/client'
import { GET_POST_BY_SLUG } from '@/lib/wordpress/queries'
import type { PostResponse } from '@/types/wordpress'

export default async function PostPage({ params }: { params: { slug: string } }) {
  const data = await fetchGraphQL<PostResponse>(
    GET_POST_BY_SLUG,
    { slug: params.slug },
    {
      revalidate: 3600,
      tags: ['posts', `post-${params.slug}`]
    }
  )

  return (
    <article>
      <h1>{data.post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: data.post.content }} />
    </article>
  )
}
```

### Utiliser le composant WPImage

```typescript
import { WPImage } from '@/components/wordpress/wp-image'

export function PostCard({ post }) {
  return (
    <div>
      <WPImage
        image={post.featuredImage?.node}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="rounded-lg"
      />
      <h3>{post.title}</h3>
    </div>
  )
}
```

### Génération statique (SSG)

```typescript
// Générer les paths statiques
export async function generateStaticParams() {
  const data = await fetchGraphQL<{ posts: { nodes: { slug: string }[] } }>(
    GET_ALL_POST_SLUGS
  )

  return data.posts.nodes.map(post => ({
    slug: post.slug
  }))
}
```

## Cache et Revalidation

### Stratégies de cache

1. **ISR (Incremental Static Regeneration)**
```typescript
fetchGraphQL(query, variables, { revalidate: 3600 }) // 1 heure
```

2. **On-Demand Revalidation**
```typescript
// Déclenché par WordPress via webhook
revalidateTag('posts')
revalidatePath('/blog')
```

3. **No Cache (pour contenu dynamique)**
```typescript
fetchGraphQL(query, variables, { revalidate: 0 })
```

## Dépannage

### Erreurs CORS
Vérifiez les headers CORS dans WordPress et que `NEXT_PUBLIC_WORDPRESS_API_URL` est correct.

### Images non chargées
1. Vérifiez `remotePatterns` dans `next.config.ts`
2. Remplacez `hostname: '**'` par votre domaine WordPress en production

### Erreurs GraphQL
1. Testez vos requêtes dans GraphiQL: `https://votre-site.com/graphql`
2. Vérifiez les logs dans la console Next.js

### Revalidation ne fonctionne pas
1. Vérifiez que `REVALIDATION_SECRET` est identique côté WordPress et Next.js
2. Testez manuellement: `curl -X POST "https://votre-site.com/api/revalidate?secret=SECRET&tag=posts"`

## Performance

### Optimisations appliquées:
- ✅ ISR avec cache tags
- ✅ Images optimisées (AVIF, WebP)
- ✅ Fragments GraphQL pour réduire la duplication
- ✅ Types TypeScript pour la sécurité
- ✅ SWC minification
- ✅ Headers de sécurité

### Recommandations:
- Utilisez `revalidate` approprié (3600s = 1h pour du contenu peu modifié)
- Préférez les tags aux paths pour la revalidation
- Limitez les requêtes GraphQL en production avec `first: 100` max

## Sécurité

- Ne commitez JAMAIS vos `.env` files
- Utilisez des secrets forts pour JWT et revalidation
- En production, remplacez `hostname: '**'` par votre domaine exact
- Activez HTTPS en production

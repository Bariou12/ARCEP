# Prompt d'Architecture - Projet Next.js

Prompt simplifié pour initialiser l'architecture et la structure d'un projet Next.js moderne.

---

## PROMPT À COPIER

```
Je veux que tu initialises un nouveau projet Next.js avec l'architecture suivante. Configure uniquement la structure, les dépendances et les fichiers de configuration de base.

## 1. INITIALISATION

```bash
npx create-next-app@latest mon-projet --typescript --tailwind --app --no-src --import-alias "@/*"
cd mon-projet
```

## 2. DÉPENDANCES

### Core
```bash
npm install react@19.2.1 react-dom@19.2.1 next@16.0.10
```

### Tailwind CSS v4
```bash
npm install -D tailwindcss@4.1.18 @tailwindcss/typography postcss tailwindcss-animate
```

### UI (shadcn/ui + Radix UI)
```bash
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar
npm install @radix-ui/react-checkbox @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install @radix-ui/react-icons @radix-ui/react-label @radix-ui/react-navigation-menu
npm install @radix-ui/react-popover @radix-ui/react-scroll-area @radix-ui/react-select
npm install @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs
npm install @radix-ui/react-toast @radix-ui/react-tooltip
npm install class-variance-authority clsx tailwind-merge lucide-react@0.561.0
```

### Carousel & GraphQL
```bash
npm install embla-carousel-react@8.6.0 graphql@16.12.0 graphql-request@7.4.0
```

## 3. STRUCTURE DES DOSSIERS

Crée cette structure complète :

```
mon-projet/
├── app/
│   ├── (home)/
│   │   └── page.tsx
│   ├── (particular)/
│   │   ├── information/
│   │   │   ├── service-quality/page.tsx
│   │   │   ├── survey-satisfaction/page.tsx
│   │   │   ├── awareness-campaigns/page.tsx
│   │   │   ├── sanction-procedures/page.tsx
│   │   │   ├── rights-recourse/page.tsx
│   │   │   └── regulator-eye/page.tsx
│   │   ├── observator/
│   │   │   ├── publications-reports/page.tsx
│   │   │   ├── rates-and-offers/page.tsx
│   │   │   ├── open-data/page.tsx
│   │   │   └── market-indicators/page.tsx
│   │   ├── the-arcep/
│   │   │   ├── careers/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── strategy/page.tsx
│   │   │   └── partners/page.tsx
│   │   └── report/
│   │       ├── track-complaint/page.tsx
│   │       └── contact-channels/page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── favicon.ico
│
├── components/
│   ├── banners/
│   │   ├── Banner.tsx
│   │   └── FullWidthBanner.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── NavDropdown.tsx
│   │   └── MobileMenu.tsx
│   ├── pages/
│   │   ├── information/
│   │   │   └── service-quality/
│   │   │       ├── OverviewSection.tsx
│   │   │       ├── ResultsByServiceSection.tsx
│   │   │       ├── MethodologySection.tsx
│   │   │       └── ReportsSection.tsx
│   │   ├── observator/
│   │   ├── the-arcep/
│   │   └── report/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedArticles.tsx
│   │   ├── QuickAccess.tsx
│   │   ├── Statistics.tsx
│   │   ├── NetworkTest.tsx
│   │   ├── Resources.tsx
│   │   ├── LatestNews.tsx
│   │   ├── UsersVoice.tsx
│   │   └── SecuritySection.tsx
│   ├── shared/
│   │   ├── SearchBar.tsx
│   │   ├── SectionTitle.tsx
│   │   └── NextPageLink.tsx
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   ├── separator.tsx
│   │   ├── input.tsx
│   │   ├── tabs.tsx
│   │   ├── carousel.tsx
│   │   ├── ArticleCard.tsx
│   │   ├── TestimonialCard.tsx
│   │   ├── StatCard.tsx
│   │   ├── DynamicCard.tsx
│   │   ├── IconCard.tsx
│   │   ├── StatsTimeline.tsx
│   │   └── Container.tsx
│   └── wordpress/
│       ├── wp-image.tsx
│       ├── wp-content.tsx
│       └── wp-link.tsx
│
├── lib/
│   ├── utils/
│   │   └── cn.ts
│   └── wordpress/
│       ├── client.ts
│       ├── queries.ts
│       ├── fragments.ts
│       └── utils.ts
│
├── types/
│   ├── global.ts
│   ├── landing.ts
│   └── wordpress.ts
│
├── public/
│   └── images/
│
└── hooks/
```

## 4. FICHIERS DE CONFIGURATION

### 4.1 `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name": "next"}],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### 4.2 `tailwind.config.ts`
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#084F60",
        secondary: "#00667E",
        tertiary: "#000000",
        accent: "#FF6B35",
        text: "var(--foreground)",
        background: "var(--background)",
        textWhite: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "var(--font-karla)", "sans-serif"],
        poppins: ["var(--font-poppins)", "sans-serif"],
        karla: ["var(--font-karla)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      container: {
        center: true,
        padding: "2rem",
        screens: {
          "2xl": "1400px",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
```

### 4.3 `postcss.config.mjs`
```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

### 4.4 `next.config.ts`
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
```

### 4.5 `components.json` (shadcn/ui)
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks",
    "types": "@/types"
  },
  "iconLibrary": "lucide"
}
```

### 4.6 `.env.local`
```bash
NEXT_PUBLIC_WORDPRESS_API_URL=https://votre-wordpress.com/graphql
WORDPRESS_AUTH_REFRESH_TOKEN=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
REVALIDATION_SECRET=your-secret-key
```

## 5. STYLES GLOBAUX (`app/globals.css`)

```css
@import "tailwindcss";
@plugin "tailwindcss-animate";
@custom-variant dark (&:is(.dark *));

:root {
  --background: #ffffff;
  --foreground: #000000;
  --primary: #084F60;
  --secondary: #00667E;
  --tertiary: #000000;
  --accent: #FF6B35;
  --text-white: #FFFFFF;
  --radius: 0.625rem;
}

@theme inline {
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
  --font-sans: var(--font-poppins);
}

/* Custom animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 6s ease-in-out infinite;
  animation-delay: 2s;
}
```

## 6. LAYOUT ROOT (`app/layout.tsx`)

```typescript
import type { Metadata } from "next";
import { Poppins, Karla, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const karla = Karla({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-karla",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mon Projet",
  description: "Description du projet",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${poppins.variable} ${karla.variable} ${inter.variable}`}>
      <body className={poppins.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
```

## 7. UTILITAIRE DE BASE (`lib/utils/cn.ts`)

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## 8. PATTERNS ARCHITECTURAUX

### Pattern de routing
- **Route groups** : `(home)`, `(particular)` pour organiser sans affecter les URLs
- **Nested routes** : Structure hiérarchique claire
- **File-based** : Chaque `page.tsx` = route

### Pattern de composants
- **Pages** : Composent plusieurs sections
- **Sections** : Container + Grid + Cards
- **UI Components** : Variants avec CVA (class-variance-authority)
- **Server Components par défaut**, `'use client'` uniquement si nécessaire

### Pattern d'imports
```typescript
// Absolus avec @/
import Header from '@/components/layout/Header'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/button'
```

### Pattern WordPress
- **GraphQL client** dans `lib/wordpress/client.ts`
- **Fragments réutilisables** dans `lib/wordpress/fragments.ts`
- **Queries composées** dans `lib/wordpress/queries.ts`
- **Helpers** dans `lib/wordpress/utils.ts`

## 9. COMMANDES POST-INSTALLATION

```bash
# Installer shadcn/ui components
npx shadcn@latest init
npx shadcn@latest add button card input tabs

# Créer tous les dossiers
mkdir -p components/{banners,layout,pages,sections,shared,ui,wordpress}
mkdir -p lib/{utils,wordpress}
mkdir -p types
mkdir -p public/images
mkdir -p hooks

# Lancer le projet
npm run dev
```

## 10. CHECKLIST

- [ ] Structure des dossiers créée
- [ ] Dépendances installées
- [ ] Configurations (tsconfig, tailwind, next.config)
- [ ] Fonts Google chargées (Poppins, Karla, Inter)
- [ ] Variables CSS définies
- [ ] shadcn/ui configuré
- [ ] Alias `@/` fonctionnel
- [ ] Layout root avec Header/Footer
- [ ] Routes de base créées
- [ ] WordPress GraphQL setup
- [ ] Variables d'environnement

CRÉE MAINTENANT L'ARCHITECTURE COMPLÈTE SANS IMPLÉMENTER LE CODE DES COMPOSANTS (garde les composants vides avec juste une structure de base).
```

---

## UTILISATION

1. Copier le prompt ci-dessus
2. Donner à une IA (Claude, GPT, etc.)
3. L'IA créera la structure et configuration sans tout le code détaillé
4. Vous implémenterez les composants selon vos besoins

## AVANTAGES

- ✅ Architecture complète
- ✅ Tous les fichiers de config
- ✅ Structure de dossiers organisée
- ✅ Technologies modernes (Next.js 16, React 19, Tailwind v4)
- ✅ Patterns clairs à suivre
- ❌ Sans implémenter chaque composant en détail

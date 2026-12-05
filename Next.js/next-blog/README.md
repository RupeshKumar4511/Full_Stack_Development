# Next.js : 
Next.js is an open-source, full-stack React framework that provides a comprehensive set of tools and features for building high-performance, production-ready web applications. It is developed and maintained by the company Vercel. 

# Create Next App : 

```bash 
npx create-next-app@latest <project-name>

// To run : 
npm run dev

```

# App Router 
App Router is the new routing system in Next.js (13+). It replaces the old Pages Router.
<br>
It handles both frontend and backend routes.
<br>
Everything inside app/ is routed by folder structure.
<br>
Folder structure of frontend part : app/users/page.tsx

# Key ideas of App Router
It Uses React Server Components by default
<br>
Built for performance
<br>
Supports streaming & suspense
<br>
Co-locates frontend + backend
<br>
Cleaner mental model

# Route Handlers
Route Handlers are the backend/API part of the App Router.
<br>
Folder structure of backend/API part : app/api/**/route.ts
<br>
All type of HTTP requests are supported.

# Features of Next.js
<b>Full Stack Capabilites</b>
<br>
<b>Image Optimization</b>
<br>
Built-in Image Optimization (next/image)
<br>
next/image is a built-in component (<Image />) that extends the standard HTML <img> element to automatically optimize images for performance.
<br>
<b>Static Site Generation</b>
<br>
A rendering method where HTML pages are generated at build time, not when a user requests them.
<br>
If the data doesn't change often in a page, Next.js can generate that page once at build time.
<br>
<b>Automatic Code Splitting</b>
<br>
Only loads the JavaScript needed for a page.
<br>
In Next.js we can categories components into client-side component and 
server-side component. Bydefault It uses React Server Component.
<Br>
We can make a component as client-side component by writing "use client" on the top of code. 
<br>
Server side component only rendered on server side but the client side component is pre-rendered on server side and then hydrated on client side which means the part of client side which does not require browser interactivity that part is pre-rendered at server and left space as placeholder for that part which requires browser interactivity and that part is rendered on browsser only.
<br>
<b>Server Side Rendering</b>
<br>
Bydefault It uses React Server Component.
<br>
Automatic Request Deduplication : To fetch data directly from database
<br>
No extra API calls required
<br>
Less JavaScript sent to browser
<br>
Better performance and optimize SEO
<br>
File based Routing : No need to install react router. It provides inbuilt routing through file-based routing.
<br>
<b>Middleware Support</b>
<br>
Run logic before a request completes:
<br>
Authentication
<br>
Logging
<br>
Redirects
<br>
Rate limiting
<br>
<b>Easy Deployment</b>
<br>
Optimized for deployment on: Vercel and AWS and Docker.
<br>
Turbopack(stable) : Default bundler for all apps with upto 5-10x faster Fast Refresh, and 2-5x faster builds. 
<br>
Turbopack File System Cashing(beta) : Even faster startup and compiles times for the largest apps. 
<br>
To enable Turbopack featuers : 
we need to configure next.config.ts file : 
<br>

```bash 

const nextConfig: NextConfig = {
  experimental:{
    turbopackFileSystemCacheForDev : true,
  }
};

```
<br>
React Compiler Suppor(stable) : Built-in integration for automatic memoization. It actually does the job of useMemo and useCallback hook(in react). For this we need to install a plugin and configure next.config.ts file
<Br>

```bash 
# install plugin
npm i babel-plugin-react-compiler@latest

# configure next.js 
const nextConfig: NextConfig = {
  reactCompiler : true,
  experimental:{
    turbopackFileSystemCacheForDev : true,
  }
};

```

# HMR (Hot Module Replacement) 
It is a development feature in modern bundlers (like Turbopack, Vite, and Webpack) that updates modules in a running application in real time without doing a full page reload.

# Built-in module 
next/server is a built-in module that provides server-only helper classes and functions for handling incoming HTTP requests and crafting responses
<br>


# Bracket Comparison in Next.js

• [id] (Required single param): Matches /users/123, 404s on /users.
<br>
• [...id] (Required catch-all): Matches /users/123 and /users/123/posts, 404s on /users.
<br>
• [[...id]] (Optional catch-all): Matches /users AND /users/123 AND /users/123/posts.

# Imp Point about Caching
We can explicity marks Routes,components and functions to be cached by simply writing "use cache" diective. 
<Br>
We can define it on file level, route level and function level.
<Br>
We can also define the life of cache using method "cacheLife". It controls when to clear. 
<br>
We can also use cacheTag("my-data"). It controls what to clear.
<Br>
We can revalidate using "revalidated()" and "revalidateTag()". 
<Br>

# Partial Pre Rendering : 
Partial Prerendering (PPR) is a rendering model in Next.js that lets us combine static and dynamic content on the exact same route.
<Br>
This gives more control over caching. 
<br>
Instead of forcing an entire page to be either 100% static (fast load, stale data) or 100% dynamic (fresh data, slower initial load), PPR serves an instant static HTML shell at build time while streaming in dynamic sections on the same HTTP request.
<br>
Imagine an e-commerce product page:
1. Static Shell (Instant): The navigation bar, product title, images, and description are pre-rendered into static HTML and served immediately from a CDN edge.
<Br>
2. Dynamic Holes (Streamed): Personalized sections—like the user's shopping cart count or live inventory—are wrapped in React <Suspense> boundaries. The static shell shows a fallback skeleton for those spots while the server fetches fresh data and streams the real UI in as soon as it is ready.
<Br>
To enable PPR : 
<Br>

```bash 
const nextConfig: NextConfig = {
  cacheComponents : true, // To cache components. By default it is false
};
```

# Build Adapters API (alpha) : 
Create custom adapters to modify the build process. 
<Br>
It modifies our next.js config and optimize the findal build outputs and adjust how our app runs.
<Br>
Deployment efficeint. 
<br>

# SEO Implementation Guide in Next.js (App Router)

Next.js renders pages on the server by default, ensuring search engine crawlers receive complete HTML `<head>` tags immediately without needing to execute client-side JavaScript.

This guide covers the **two primary ways** to implement metadata in the Next.js App Router, along with essential technical SEO files (`robots.ts` and `sitemap.ts`).

---

## Table of Contents
- [1. Method 1: Config-Based Static Metadata (`metadata`)](#1-method-1-config-based-static-metadata-metadata)
- [2. Method 2: Dynamic Metadata (`generateMetadata`)](#2-method-2-dynamic-metadata-generatemetadata)
- [3. Comparison: Static vs. Dynamic Metadata](#3-comparison-static-vs-dynamic-metadata)
- [4. Essential Technical SEO Files](#4-essential-technical-seo-files)

---

## 1. Method 1: Config-Based Static Metadata (`metadata`)

Use this approach for pages whose content and SEO tags do not change per request (e.g., Home, About, Pricing, Contact).

### Step 1: Configure Global Defaults in Root Layout
Define `metadataBase` and a `title.template` in `app/layout.tsx` so child routes automatically inherit your brand suffix and base URL.

```tsx
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: 'Acme Store | Modern Tech Gear',
    template: '%s | Acme Store', // Child titles become "About Us | Acme Store"
  },
  description: 'Shop high-performance developer accessories and workspace gear.',
  keywords: ['developer gear', 'mechanical keyboards', 'desk setup'],
  openGraph: {
    title: 'Acme Store | Modern Tech Gear',
    description: 'Shop high-performance developer accessories and workspace gear.',
    url: 'https://example.com',
    siteName: 'Acme Store',
    images: [
      {
        url: '/og-home.png', // Resolves to https://example.com
        width: 1200,
        height: 630,
        alt: 'Acme Store Banner',
      },
    ],
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### Step 2: Override Metadata on Specific Static Pages
Export a `metadata` object in any child `page.tsx` file. Next.js shallow-merges it with the root layout metadata.

```tsx
// app/about/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us', // Renders as: <title>About Us | Acme Store</title>
  description: 'Learn about our mission to build ergonomic developer tools.',
  alternates: {
    canonical: '/about', // Prevents duplicate URL indexing
  },
};

export default function AboutPage() {
  return (
    <main>
      <h1>About Acme Store</h1>
    </main>
  );
}
```

---

## 2. Method 2: Dynamic Metadata (`generateMetadata`)

Use this approach for dynamic routes—such as blog posts (`/blog/[slug]`), product pages (`/products/[id]`), or user profiles—where SEO tags depend on route parameters or API/database responses.

> **Note (Next.js 15+):** `params` and `searchParams` are asynchronous Promises and must be awaited.

```tsx
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

// 1. Fetch data and return dynamic metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  // Next.js automatically deduplicates identical fetch() calls across generateMetadata and the page
  const post = await fetch(`https://example.com{slug}`).then((res) =>
    res.json()
  );

  if (!post) {
    return {
      title: 'Post Not Found',
      robots: { index: false },
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.authorName],
      images: [
        {
          url: post.coverImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImageUrl],
    },
  };
}

// 2. Render the page using the same data
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetch(`https://example.com{slug}`).then((res) =>
    res.json()
  );

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
```

> **Performance Tip:** If you use an ORM (such as Prisma or Drizzle) instead of `fetch()`, wrap your database query in React's `cache()` function so `generateMetadata` and the page component share the result without querying the database twice.

---

## 3. Comparison: Static vs. Dynamic Metadata

| Feature | Method 1: `export const metadata` | Method 2: `export async function generateMetadata` |
| :--- | :--- | :--- |
| **Best For** | Static pages (Home, Pricing, FAQ, Contact) | Dynamic routes (`/blog/[slug]`, `/product/[id]`) |
| **Data Source** | Hardcoded strings and objects | APIs, databases, CMS, or URL `params` |
| **Execution** | Evaluated at build time | Evaluated at build time (SSG) or request time (SSR) |
| **Coexistence** | Cannot export both in the same file | Cannot export both in the same file |

---

## 4. Essential Technical SEO Files

Place these special route files inside your `app/` directory so search engines can discover and crawl your site properly.

### `app/robots.ts`
Defines crawler access rules and points bots to your XML sitemap.

```ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: 'https://example.com',
  };
}
```

### `app/sitemap.ts`
Dynamically generates `/sitemap.xml` containing both static and dynamic URLs.

```ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetch('https://example.com').then((r) => r.json());

  const blogUrls = posts.map((post: { slug: string; updatedAt: string }) => ({
    url: `https://example.com{post.slug}`,
    lastModified: new Date(post.updatedAt),
  }));

  return [
    { url: 'https://example.com', lastModified: new Date() },
    { url: 'https://example.com', lastModified: new Date() },
    ...blogUrls,
  ];
}
```

# Static Image Structure for SEO 

```bash 

├── public/
│   └── images/                     # Root folder for standard static images
│       ├── blog/                   # Categorized by content section (not by date)
│       │   └── nextjs-seo-architecture.webp
│       ├── products/               # Descriptive, keyword-rich filenames
│       │   └── ergonomic-office-chair-black.webp
│       └── brand/                  # Logos and static marketing graphics
│           └── company-logo.svg
└── src/
    ├── app/
    │   ├── favicon.ico             # Automatically mapped to <link rel="icon">
    │   ├── icon.png                # App icon (auto-generates size/type tags)
    │   ├── apple-icon.png          # Apple touch icon
    │   ├── opengraph-image.png     # Default fallback social sharing image (1200x630)
    │   └── twitter-image.png       # Default X/Twitter card image
    └── assets/                     # (Optional) Static images imported directly into JS/TS
        └── hero-banner.webp        # Bundled with content hashes for instant cache-busting

```

# AEO & GEO Guide for Next.js

A practical guide to **Answer Engine Optimization (AEO)** and **Generative Engine Optimization (GEO)**, with a step-by-step implementation for a Next.js (App Router) application.

---

## Table of Contents

1. [Basics](#1-basics)
2. [How AI answer systems work](#2-how-ai-answer-systems-work)
3. [Practical tactics](#3-practical-tactics)
4. [Implementation in Next.js](#4-implementation-in-nextjs)
5. [Measuring results](#5-measuring-results)
6. [Checklist](#6-checklist)
7. [Caveats](#7-caveats)
8. [References](#8-references)

---

## 1. Basics

### SEO vs AEO vs GEO

| | SEO | AEO | GEO |
|---|---|---|---|
| **Full name** | Search Engine Optimization | Answer Engine Optimization | Generative Engine Optimization |
| **Goal** | Rank in a list of links | Be chosen as the direct answer | Be cited or mentioned in an AI-synthesized answer |
| **Where it shows** | Google / Bing results pages | Featured snippets, AI Overviews, voice assistants | ChatGPT, Perplexity, Gemini, Claude, Copilot |
| **Main metric** | Position, CTR | Answer / snippet presence | Citation share, brand mentions |

- **AEO** is the broad discipline: make your content the source of a direct answer, whether from a snippet, a voice assistant or an AI chatbot.
- **GEO** is the generative-AI side of that. The term comes from a 2024 research paper (see [References](#8-references)) describing a black-box approach where site owners edit their content to increase its visibility in generative engine responses.
- In practice the two overlap heavily, and both build on SEO fundamentals. Google itself says its AI features are rooted in core Search ranking and quality systems and that no special extra optimization is required to appear in AI Overviews or AI Mode.

---

## 2. How AI answer systems work

Most generative engines follow the same pattern:

1. **Retrieve**: a search step finds relevant pages (often fanning one question out into several sub-queries).
2. **Generate**: an LLM writes an answer from the retrieved sources.
3. **Cite**: some sources are linked or mentioned.

What follows from this:

- If your page isn't **crawlable and indexable**, it can't be retrieved.
- If the answer isn't **easy to extract**, it won't be quoted.
- If your claims aren't **specific and credible**, another source gets cited.

---

## 3. Practical tactics

### Content tactics

| Tactic | How |
|---|---|
| **Answer first** | Put a 1–2 sentence direct answer right under each heading, then elaborate. |
| **Question-style headings** | Use H2/H3 phrased like real queries ("What is AEO?"). |
| **Extractable formats** | Use lists, tables, short paragraphs, step-by-step sections. |
| **Statistics, quotes, sources** | The GEO paper found that adding credible quotations, statistics and cited sources boosted visibility by up to roughly 40% in its tests. |
| **Don't keyword-stuff** | The same paper found keyword stuffing gave minimal or no benefit. |
| **Original value** | Unique data, first-hand experience and expert insight beat commodity content. |
| **Consistent entities** | Use the same brand, product and author names everywhere. |
| **Trust signals** | Author bylines, publish and updated dates, About and Contact pages. |
| **Freshness** | Keep key pages updated and `lastModified` accurate. |
| **Off-site presence** | AI answers also draw on forums, videos, reviews and social content, so be present where your audience discusses your topic. |

### Technical tactics

- Server-render or statically generate content pages.
- Add accurate **JSON-LD** structured data that matches the visible content.
- Allow crawling in `robots.txt` and in any CDN/WAF settings.
- Provide a clean **sitemap** and strong internal linking.
- Keep important content as real HTML text, not hidden behind JS or images.
- Maintain good page experience and Core Web Vitals.

---

## 4. Implementation in Next.js

All examples use the **App Router** with TypeScript.

### Step 1: Render on the server

Many AI crawlers do not execute JavaScript. Use Server Components, SSG or ISR for content pages, and avoid injecting JSON-LD from client components or `useEffect`.

**Test:** open the page with *View Source* (not Inspect) and search for `application/ld+json`. If it's there, crawlers can see it.

### Step 2: Metadata and canonical URLs

```tsx
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'
import { getPost } from '@/lib/posts'

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `https://example.com/blog/${slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
  }
}
```

### Step 3: Reusable, safe JSON-LD component

Use a plain `<script>` tag (not `next/script`) and escape `<` to prevent XSS.

```bash
npm i -D schema-dts
```

```tsx
// components/json-ld.tsx
import type { Thing, WithContext } from 'schema-dts'

export function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
```

### Step 4: Organization schema (site-wide)

```tsx
// app/layout.tsx
import { JsonLd } from '@/components/json-ld'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Example Inc',
            url: 'https://example.com',
            logo: 'https://example.com/logo.png',
            sameAs: [
              'https://www.linkedin.com/company/example',
              'https://x.com/example',
            ],
          }}
        />
        {children}
      </body>
    </html>
  )
}
```

### Step 5: Article and FAQ schema (per page)

```tsx
// app/blog/[slug]/page.tsx
import { JsonLd } from '@/components/json-ld'
import { getPost } from '@/lib/posts'

export default async function Page(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.summary,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          mainEntityOfPage: `https://example.com/blog/${slug}`,
          author: { '@type': 'Person', name: post.author.name, url: post.author.url },
          publisher: { '@type': 'Organization', name: 'Example Inc' },
        }}
      />

      {post.faqs.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }}
        />
      )}

      <h1>{post.title}</h1>
      <p>{post.summary}</p> {/* answer-first intro */}
      {/* ...body, with question-style headings, lists and tables... */}

      {post.faqs.map((f) => (
        <section key={f.question}>
          <h2>{f.question}</h2>
          <p>{f.answer}</p>
        </section>
      ))}
    </article>
  )
}
```

> **Rule:** structured data must match what is visibly on the page. Never mark up content users can't see.

Other useful types: `Person` (author pages), `Product`, `BreadcrumbList`, `HowTo`, `LocalBusiness`, `SoftwareApplication`.

### Step 6: `robots.ts` (AI crawlers)

```ts
// app/robots.ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] },
      // Optional explicit rules for AI search/user-fetch bots:
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot'],
        allow: '/',
      },
      // Example: opt out of training-only crawlers
      // { userAgent: ['GPTBot', 'Google-Extended', 'CCBot'], disallow: '/' },
    ],
    sitemap: 'https://example.com/sitemap.xml',
  }
}
```

- Vendors often run **separate bots** for training, search indexing and user-triggered fetches. Blocking one doesn't necessarily block the others.
- Bot names change, so verify against each vendor's current documentation.
- Also check your CDN/WAF (e.g. Cloudflare bot rules), which can block crawlers even when `robots.txt` allows them.

### Step 7: `sitemap.ts`

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()

  return [
    { url: 'https://example.com', lastModified: new Date() },
    ...posts.map((p) => ({
      url: `https://example.com/blog/${p.slug}`,
      lastModified: p.updatedAt, // keep accurate
    })),
  ]
}
```

### Step 8 (optional): `llms.txt`

A proposed Markdown index of your key pages for LLMs. No major engine has confirmed it as a ranking or citation signal, so treat it as optional and low-cost.

```ts
// app/llms.txt/route.ts
export const dynamic = 'force-static'

export function GET() {
  const body = `# Example Inc
> One-line description of what you do.

## Key pages
- [Pricing](https://example.com/pricing): Plans and costs
- [Docs](https://example.com/docs): Product documentation
- [Blog](https://example.com/blog): Guides and articles
`
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
```

### Step 9: Validate

- [Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org)
- View Source check for `application/ld+json`
- Google Search Console URL Inspection to confirm indexing

---

## 5. Measuring results

| Method | What it tells you |
|---|---|
| **Google Search Console** | Indexing status plus generative-AI appearance insights (impressions and share in AI features). |
| **Analytics referrers** | Visits from `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, etc. |
| **Server logs** | Which AI bots crawl you, and how often. |
| **Manual prompt testing** | Run your target questions monthly and record whether you're cited or mentioned. |

Remember that GEO gains reported in research measure **citation share**, not guaranteed clicks.

---

## 6. Checklist

- [ ] Content pages are server-rendered or static
- [ ] Unique title, description and canonical URL on every page
- [ ] Organization schema site-wide; Article/FAQ/Product/etc. per page
- [ ] JSON-LD rendered server-side and matching visible content
- [ ] Answer-first intros and question-style headings
- [ ] Original stats, quotes and named sources
- [ ] Author bylines and accurate published/updated dates
- [ ] `robots.ts` and `sitemap.ts` configured
- [ ] No accidental blocking by CDN/WAF
- [ ] Internal links use real `<a>`/`next/link`; key content in HTML text
- [ ] Measurement in place (Search Console, referrers, prompt tests)

---

## 7. Caveats

- **Google says there's no secret trick.** Its guidance is that SEO fundamentals and genuinely helpful, unique content are what matter for AI features.
- **Schema isn't a magic lever.** Vendor blogs often claim large lifts from FAQ schema. Treat those as marketing figures rather than independent evidence.
- **FAQ rich results** are restricted in classic Google search, but FAQ markup is harmless and still clarifies structure.
- **Each AI engine behaves differently** and none publishes its full rules, so test on your own topics.
- **Research findings vary by domain.** What helped in one category in the GEO paper may not help in yours.

---

## 8. References

**Research**
1. Aggarwal et al., *GEO: Generative Engine Optimization* (KDD 2024), the original GEO paper
   https://arxiv.org/abs/2311.09735 · project page: https://geo-optim.github.io/GEO/

**Google (official guidance)**
2. Optimizing your website for generative AI features on Google Search
   https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
3. AI features and your website
   https://developers.google.com/search/docs/appearance/ai-features
4. Top ways to ensure your content performs well in Google's AI experiences
   https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search

**AEO practice**
5. HubSpot, *What is answer engine optimization (AEO)?*
   https://blog.hubspot.com/marketing/answer-engine-optimization

**Next.js implementation**
6. Next.js docs, *How to implement JSON-LD in your Next.js application*
   https://nextjs.org/docs/app/guides/json-ld
7. freeCodeCamp, *JSON-LD structured data in Next.js App Router*
   https://www.freecodecamp.org/news/nextjs-json-ld-structured-data

**Tools**
8. Rich Results Test: https://search.google.com/test/rich-results
9. Schema Markup Validator: https://validator.schema.org
10. `schema-dts` (TypeScript types for Schema.org): https://github.com/google/schema-dts
# Next.js Server Actions

A **Server Action** in Next.js is an asynchronous function that executes securely on the server, allowing you to handle form submissions and data mutations directly from your React components without manually creating API endpoints.

Under the hood, Next.js turns a Server Action into a hidden HTTP `POST` endpoint. When triggered from the browser, Next.js executes the function on the server and can return both data and updated UI in a single network roundtrip.

---

## How to Create a Server Action

You define a Server Action using the `'use server'` directive in one of two ways:

### 1. In a Separate File (Recommended for Client & Server Components)
Place `'use server'` at the very top of a file to mark all exported functions as Server Actions.

```typescript
// app/actions.ts
'use server'

import { revalidatePath } from 'next/cache'

export async function createTodo(formData: FormData) {
  const title = formData.get('title') as string
  
  // Mutate data directly (e.g., database call)
  await db.todo.create({ data: { title } })
  
  // Purge cached data and update the UI in one roundtrip
  revalidatePath('/todos')
}
```

### 2. Inline Inside a Server Component
Place `'use server'` at the top of an `async` function body inside a Server Component.

```tsx
// app/page.tsx
export default function Page() {
  async function handleSubmit(formData: FormData) {
    'use server'
    // Server-side logic here
  }

  return (
    <form action={handleSubmit}>
      <input name="title" type="text" required />
      <button type="submit">Add</button>
    </form>
  )
}
```

---

## How to Invoke a Server Action

* **HTML Forms (`<form action={...}>`):** Automatically passes a `FormData` object to your action and supports progressive enhancement (works even before JavaScript loads).
* **Buttons (`<button formAction={...}>`):** Lets a single form trigger different actions depending on which button is clicked.
* **Event Handlers (`onClick`, `onChange`):** Call the imported action directly inside a Client Component event handler (often paired with `useTransition` for pending states).
* **Form State & Loading (`useActionState`):** Wrap your action in React's `useActionState` hook on the client to track `isPending` states and handle validation errors returned by the server.

---

## Key Behaviors & Best Practices

* **Single-Roundtrip Revalidation:** Calling `revalidatePath()`, `revalidateTag()`, `cookies().set()`, or `redirect()` inside an action automatically updates the server cache and streams the refreshed UI back to the browser in the exact same request.
* **Treat Every Action as a Public Endpoint:** Even though Next.js obfuscates the route with an encrypted action ID, anyone can send a raw `POST` request to it. Always verify user authentication/authorization and validate inputs (e.g., with Zod) *inside* the function.
* **Sequential Client Execution:** Next.js queues Server Actions on the client one at a time to keep UI updates consistent. Avoid using `Promise.all` on the client to run multiple Server Actions in parallel; instead, perform parallel work inside a single Server Action or use Route Handlers for read-only data fetching.

---




## Resources

* [Official Next.js Server Actions Guide](https://nextjs.org)


# Prisma ORM schema : 

```bash 

// =============================
// ENUMS
// =============================

enum Role {
  ADMIN
  MANAGER
  MEMBER
}

enum ProjectStatus {
  DRAFT
  ACTIVE
  COMPLETED
  ARCHIVED
}

enum TaskPriority {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}

// =============================
// USER MODEL
// =============================

model User {
  id            Int       @id @default(autoincrement())
  uuid          String    @unique @default(uuid())
  email         String    @unique
  username      String?   @unique
  password      String
  role          Role      @default(MEMBER)
  isActive      Boolean   @default(true)

  profile       Profile?          // 1–1 relation
  projects      Project[]         // 1–many
  tasks         Task[]            // 1–many
  memberships   ProjectMember[]   // many–many

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([email])
}

// =============================
// PROFILE (1–1 RELATION)
// =============================

model Profile {
  id        Int     @id @default(autoincrement())
  bio       String?
  avatarUrl String?
  metadata  Json?   // JSON field

  userId    Int     @unique
  user      User    @relation(fields: [userId], references: [id], onDelete: Cascade)
}

// =============================
// PROJECT MODEL
// =============================

model Project {
  id          Int           @id @default(autoincrement())
  title       String
  description String?
  status      ProjectStatus @default(DRAFT)
  budget      Decimal?      @db.Decimal(10,2)
  tags        String[]      // array example (Postgres only)

  ownerId     Int
  owner       User          @relation(fields: [ownerId], references: [id])

  tasks       Task[]
  members     ProjectMember[]

  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt

  @@index([status])
  @@unique([title, ownerId]) // composite unique
}

// =============================
// TASK MODEL
// =============================

model Task {
  id          Int           @id @default(autoincrement())
  title       String
  content     String?
  priority    TaskPriority  @default(MEDIUM)
  isCompleted Boolean        @default(false)
  dueDate     DateTime?

  projectId   Int
  project     Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)

  assigneeId  Int?
  assignee    User?         @relation(fields: [assigneeId], references: [id])

  // Self relation (parent-child task)
  parentId    Int?
  parent      Task?         @relation("TaskHierarchy", fields: [parentId], references: [id])
  subtasks    Task[]        @relation("TaskHierarchy")

  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt

  @@index([priority])
}

// =============================
// MANY-TO-MANY (Explicit)
// =============================

model ProjectMember {
  id         Int     @id @default(autoincrement())

  userId     Int
  projectId  Int

  role       Role    @default(MEMBER)

  user       User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  project    Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  joinedAt   DateTime @default(now())

  @@unique([userId, projectId]) // composite unique
}

// =============================
// SOFT DELETE EXAMPLE
// =============================

model AuditLog {
  id          Int      @id @default(autoincrement())
  action      String
  entity      String
  entityId    Int
  data        Json?
  isDeleted   Boolean  @default(false)
  deletedAt   DateTime?

  createdAt   DateTime @default(now())
}

```

# Queries Using Prisma ORM

```bash 
// ============================
// CREATE
// ============================

// Create one
await prisma.user.create({
  data: {
    email: "john@test.com",
    password: "hashed",
    role: "MEMBER"
  }
})

// Create with relation
await prisma.user.create({
  data: {
    email: "alex@test.com",
    password: "123",
    profile: {
      create: { bio: "Developer" }
    }
  }
})

// Create many
await prisma.user.createMany({
  data: [
    { email: "a@test.com", password: "123" },
    { email: "b@test.com", password: "123" }
  ]
})


// ============================
// READ
// ============================

// Find unique
await prisma.user.findUnique({
  where: { id: 1 }
})

// Find first
await prisma.user.findFirst({
  where: { role: "ADMIN" }
})

// Find many
await prisma.user.findMany()

// Select specific fields
await prisma.user.findMany({
  select: { email: true, role: true }
})

// Include relations
await prisma.user.findUnique({
  where: { id: 1 },
  include: { projects: true, profile: true }
})

// Filtering
await prisma.user.findMany({
  where: {
    email: { contains: "test" },
    role: { in: ["ADMIN", "MANAGER"] }
  }
})

// AND / OR
await prisma.user.findMany({
  where: {
    OR: [
      { role: "ADMIN" },
      { isActive: true }
    ]
  }
})


// ============================
// UPDATE
// ============================

// Update one
await prisma.user.update({
  where: { id: 1 },
  data: { role: "MANAGER" }
})

// Update many
await prisma.user.updateMany({
  where: { role: "MEMBER" },
  data: { isActive: false }
})

// Nested update
await prisma.user.update({
  where: { id: 1 },
  data: {
    profile: {
      update: { bio: "Updated bio" }
    }
  }
})


// ============================
// DELETE
// ============================

// Delete one
await prisma.user.delete({
  where: { id: 1 }
})

// Delete many
await prisma.user.deleteMany({
  where: { isActive: false }
})


// ============================
// UPSERT
// ============================

await prisma.user.upsert({
  where: { email: "john@test.com" },
  update: { role: "ADMIN" },
  create: {
    email: "john@test.com",
    password: "123"
  }
})


// ============================
// RELATIONS
// ============================

// Connect
await prisma.project.update({
  where: { id: 1 },
  data: {
    members: {
      connect: { id: 2 }
    }
  }
})

// Disconnect
await prisma.project.update({
  where: { id: 1 },
  data: {
    members: {
      disconnect: { id: 2 }
    }
  }
})

// Set
await prisma.project.update({
  where: { id: 1 },
  data: {
    members: {
      set: [{ id: 1 }, { id: 2 }]
    }
  }
})


// ============================
// SELF RELATION
// ============================

// Create subtask
await prisma.task.create({
  data: {
    title: "Subtask",
    parent: {
      connect: { id: 1 }
    },
    projectId: 1
  }
})

// Get task with subtasks
await prisma.task.findUnique({
  where: { id: 1 },
  include: { subtasks: true }
})


// ============================
// PAGINATION
// ============================

// Offset pagination
await prisma.user.findMany({
  skip: 10,
  take: 5
})

// Cursor pagination
await prisma.user.findMany({
  cursor: { id: 5 },
  take: 5
})


// ============================
// ORDER BY
// ============================

await prisma.user.findMany({
  orderBy: { createdAt: "desc" }
})


// ============================
// AGGREGATION
// ============================

// Count
await prisma.user.count()

// Aggregate
await prisma.user.aggregate({
  _count: true,
  _max: { createdAt: true }
})

// Group By
await prisma.user.groupBy({
  by: ["role"],
  _count: { role: true }
})


// ============================
// TRANSACTIONS
// ============================

// Array transaction
await prisma.$transaction([
  prisma.user.create({ data: { email: "x@test.com", password: "123" } }),
  prisma.project.create({ data: { title: "Proj", ownerId: 1 } })
])

// Interactive transaction
await prisma.$transaction(async (tx) => {
  const user = await tx.user.create({
    data: { email: "z@test.com", password: "123" }
  })

  await tx.project.create({
    data: { title: "New Project", ownerId: user.id }
  })
})


// ============================
// RAW SQL
// ============================

// Query raw
await prisma.$queryRaw`SELECT * FROM "User"`

// Execute raw
await prisma.$executeRaw`DELETE FROM "User" WHERE id = 1`

```
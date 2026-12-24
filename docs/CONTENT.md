# Content Collections

Content lives in `src/content/` with Zod schema validation in `content.config.ts`.

## Project Frontmatter

```yaml
---
title: 'Project Name'
description: 'One-line description'
featured: true
techStack: ['Astro', 'React', 'TypeScript']
role: 'Full-stack Developer'
links:
  demo: 'https://example.com'
  repo: 'https://github.com/user/repo'
image: './project-screenshot.png'
publishDate: 2024-01-15
---
```

## Blog Frontmatter

```yaml
---
title: 'Blog Post Title'
description: 'Meta description for SEO'
publishDate: 2024-01-15
updatedDate: 2024-01-20
tags: ['astro', 'react', 'tutorial']
draft: false
copyMarkdown: true
tocLabels:
  how-prompt-caching-works: How caching works
---
```

`tocLabels` maps each section’s anchor ID (without `#`) to a shorter label in the
article’s language. Sections without an entry use the full heading.

`copyMarkdown` defaults to `true`. Set it to `false` to drop the post's
Markdown copy button in the reading tools and stop generating its `/blog/<slug>.md` file.

## Blog Postcards

Each post's postcard illustration lives with the post's other assets at
`src/assets/blog/<slug>/postcard.webp` (1080×720, shared by the French and
English versions). A post without one uses `src/assets/blog/postcard.webp`. The build resizes each postcard to 240, 360, 540, 720 and 1080px and the page picks one by `srcset`.
Stamp, tape and title highlight are set per slug in `src/lib/blog-design.ts`.

## File Naming

- Content files: `kebab-case.md` (e.g., `my-project.md`)
- Images: Place in same directory, reference with `./`

## Data Flow

```
src/content/projects/*.md
         ↓
   Zod schema validation (content.config.ts)
         ↓
   Type-safe getCollection('projects')
         ↓
   Rendered in Astro pages
```

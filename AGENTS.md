# Project instructions

Personal portfolio + blog at melmayan.fr. Astro SSG + React 19 islands + Tailwind v4 + shadcn/ui. Deployed to Cloudflare Pages.

## Package Manager

pnpm (not npm)

## Commands

```bash
pnpm dev          # Dev server (localhost:4321)
pnpm build        # Production build
pnpm lint         # ESLint
pnpm format       # Prettier
$validate         # Codex: run format + lint + build checks
/validate         # Claude: run format + lint + build checks
```

## Code Style

Do not add comments. Write code that explains itself through naming and
structure instead. Rationale for a change belongs in the commit message or PR
description, not in the source. Leave existing comments alone unless the code
they describe is being removed.

## Critical Gotcha

shadcn components using React Context (Dialog, Sheet, Select, DropdownMenu) **must be wrapped** in a single `.tsx` file. Astro creates separate islands that can't share context.

```tsx
// CORRECT: Single wrapper .tsx in the matching domain folder (src/components/<domain>/)
export function ProjectModal() {
  return (
    <Dialog>
      <DialogTrigger>...</DialogTrigger>
      <DialogContent>...</DialogContent>
    </Dialog>
  );
}
```

## Image generation

For every image generation or edit, append the exact prompt to `output/imagegen/<asset>/prompts.md`. Include retries, ordered references, tool settings and export steps. Keep earlier prompts when regenerating an asset. Store source images separately and record their location. See the [footer example](output/imagegen/footer/prompts.md).

## Documentation

- [docs/ASTRO-REACT.md](docs/ASTRO-REACT.md) - Island architecture, hydration, MDX patterns
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) - Visual rules and rebrand directives (read before any visual change)
- [docs/STYLING.md](docs/STYLING.md) - Tailwind, theme colors, responsive design
- [docs/COMPONENTS.md](docs/COMPONENTS.md) - shadcn/ui usage, custom components
- [docs/CONTENT.md](docs/CONTENT.md) - Content collections, frontmatter schemas
- [docs/BLOG-SCOPE.md](docs/BLOG-SCOPE.md) - Blog voice, MDX components, pre-publish checks
- [docs/CLAUDISMS.md](docs/CLAUDISMS.md) - Banned AI-writing tells (read before writing any prose: posts, copy, commits, PR bodies)
- [docs/LESSONS.md](docs/LESSONS.md) - Learned mistakes (updated by the `learn` skill)

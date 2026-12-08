---
name: nextjs-portfolio
description: Implement or review this portfolio's Next.js App Router pages, bilingual routes, metadata, accessibility, responsive behavior, and professional content. Use for portfolio UI or routing changes.
---

# Next.js portfolio

## Project conventions

- Inspect the current branch, repository instructions, and relevant files before changing code. Preserve existing work.
- Follow the installed Next.js and React versions in `package.json` and `yarn.lock`. Check version-matched documentation for framework behavior that may have changed.
- Keep the Spanish and English public routes working: `/es`, `/en`, `/es/casos/portafolio`, and `/en/case-studies/portfolio`. Preserve direct navigation and reciprocal language switching.
- Render the correct `lang` value in the initial HTML for each localized page. Do not rely on client-side effects to set the page language.
- Keep page titles, descriptions, links, and visible copy in the page's language. Keep the sitemap limited to canonical public production URLs.
- Use semantic headings, landmarks, descriptive link names, visible keyboard focus, sufficient contrast, and respect reduced-motion preferences.
- Check mobile and desktop layouts. Avoid horizontal overflow and ensure essential content works without animation or JavaScript where practical.
- Publish only professional claims and project details confirmed by Samuel and authorized for public use. Do not invent employers, dates, metrics, project outcomes, client names, or permissions.

## Validation

- Inspect `package.json` before choosing checks. The current scripts include `yarn lint`, `yarn typecheck`, and `yarn build`.
- For route or interaction changes, check direct URLs, language switching, LinkedIn destination without submitting messages, keyboard navigation, and mobile layout.
- Report the exact environment, routes, viewport sizes, commands, and results. Distinguish local or mocked checks from public deployment checks.
- Do not install dependencies, change deployment configuration, push, merge, or deploy unless the user explicitly authorizes that action.

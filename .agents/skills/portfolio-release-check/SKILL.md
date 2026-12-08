---
name: portfolio-release-check
description: Assess whether a proposed portfolio release is ready by checking route behavior, metadata, accessibility, dependency support, and build validation. Use before an integration or deployment decision.
---

# Portfolio release check

## Review

1. Read the current branch, working-tree status, pull request base and head, and `package.json`, lockfile, CI workflow, sitemap configuration, and validation notes. Preserve unrelated changes.
2. Compare the candidate branch with its actual base. Confirm mergeability and current CI results from GitHub when access is available.
3. Check `/`, `/es`, `/en`, `/es/casos/portafolio`, and `/en/case-studies/portfolio`. Confirm the root redirects with an explicit destination, each public route returns the intended page, and unsupported locales return 404.
4. Inspect the initial HTML for correct language, localized title and description, canonical and language alternates where configured, robots directives, and sitemap URLs. Confirm production URLs in the sitemap resolve to public canonical pages.
5. Check keyboard focus, semantic structure, accessible link names, contrast or automated accessibility results where tooling is available, and responsive behavior at desktop, tablet, and mobile sizes.
6. Check the exact resolved dependency versions in the lockfile against current upstream support status and advisories. Run a live package audit only when network access is authorized. State when advisory verification could not be performed.
7. Run applicable existing commands, normally `yarn lint`, `yarn typecheck`, and `yarn build`. Do not claim checks passed unless they ran successfully on the candidate revision.

## Report

- Separate confirmed release blockers from improvements that can follow publication.
- Include the evidence, environment, routes, commands, and result for each check. Identify unavailable production or preview checks.
- Recommend integrate, hold, or gather more evidence, with the reason.
- This review does not authorize changing code, posting to GitHub, merging, or deploying. Ask for explicit authorization before any such action.

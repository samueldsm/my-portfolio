---
name: nextjs-security-review
description: Perform a read-only defensive security review of this Next.js portfolio, its dependencies, route behavior, rendering, and deployment-facing configuration. Use for security questions or before assessing security readiness.
---

# Next.js security review

## Scope

- Review the selected branch and relevant changes without modifying files. Preserve unrelated work and do not inspect environment files, credentials, or private user data.
- This repository is a public portfolio. First verify whether the current revision adds server actions, route handlers, API endpoints, authentication, user input, or external data flows. Do not assume those features exist.
- Review dependency manifests and the lockfile for exact resolved versions. Separate production and development dependencies, direct and transitive packages, and confirmed advisories from unverified risk signals.
- Verify current support status and advisories from authoritative upstream sources when network access is authorized. A local inventory alone cannot establish that dependencies are free of vulnerabilities. Never install packages or run a registry audit without authorization for that network disclosure.
- Inspect relevant code for unsafe HTML rendering, URL or redirect handling, externally supplied data, secret exposure, and unnecessary client-side exposure.
- Review available security headers and deployment-facing configuration. Distinguish repository configuration from settings that can only be verified in the hosting provider.
- Consider outbound links, image/font loading, robots and indexing behavior, and preview access where they affect privacy or exposure.

## Findings and verification

- Classify each item as confirmed, probable, or unverified. Include severity, confidence, concise file or advisory evidence, impact, and a minimal remediation proposal.
- Do not claim exploitability without evidence of the affected code path and deployment conditions. Do not treat a missing header as a confirmed vulnerability without checking actual public responses when authorized.
- Report exact commands and their results. Do not run builds, tests, scanners, or live-target checks unless the user requests them and the required access is authorized.
- Separate release blockers from follow-up hardening. Do not edit files, contact external services, push, merge, or deploy as part of this review.

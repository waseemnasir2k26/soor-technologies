# Changelog

All notable changes to this project are documented in this file.

## [2026.10] - 2026-10-12

- soor-technologies is a public React 19 + Vite + Tailwind 4 marketing site for SOOR Technologies (Odoo ERP partner, Kuwait) with four routes and Vercel config; the repo has only the February 2026 initial commit plus release commits.
- Reviewed October 2026: tree re-checked; the README has no external links to verify.
- Known gaps: README code fences are escaped and render literally on GitHub; README says MIT but no LICENSE existed, so a standard MIT LICENSE was added in this release; no tests or CI; the contact form has no documented backend.
- Release housekeeping only: package version 1.1.0 to 1.2.0, Status line, changelog, LICENSE and Work with SkynetLabs section. No application code changes.

## [2026.09] - 2026-09-16

- Maintenance review of soor-technologies — a marketing website for SOOR Technologies, presented as Kuwait's leading Odoo ERP partner.
- Status: React 19 + Vite SPA with Tailwind CSS 4, Framer Motion, React Router 7 and Lucide icons. Four routes (`/`, `/services`, `/about`, `/contact`) built from `src/pages/` over 13 shared components in `src/components/`; SEO meta and structured data live in `index.html`. Configured for Vercel via `vercel.json`. The repo still contains only the initial commit from February 2026.
- Reviewed September 2026: documentation refreshed and the package version bumped to 1.1.0 for release v2026.09. No application code changes.
- Known gaps: the README's fenced code blocks are escaped as `\`\`\`` and therefore render literally on GitHub instead of as code blocks; README claims MIT but no LICENSE file is committed; no CHANGELOG before this release; no tests or CI; the contact form has no documented backend, and `public/` holds only a favicon.

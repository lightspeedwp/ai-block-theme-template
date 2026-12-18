# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security

---

## [1.0.1] - 2026-12-08

### Changed

- Replaced the legacy `.eslintrc.json`/`.eslintignore` with an `eslint.config.cjs` flat config (ESLint 10) that keeps the project's previous rule set; `.distignore`, the CI labeler and the linting agent now point at the flat config.

### Fixed

- Repaired `package.json` and `theme.json`, which were invalid JSON on `develop`, and regenerated `package-lock.json` and `composer.lock` so `npm ci` and `composer install` succeed.
- Restored the semantic colour palette, link styles and template part metadata in `theme.json`.
- Fixed the ESLint and Stylelint configuration to use the installed toolchain, and fixed the lint errors it surfaced.
- Updated GitHub Actions workflows: removed the duplicate markdown-lint workflow, corrected the PHP setup action, moved to Node 26.
- Replaced the deprecated CSS `clip` property with `clip-path` in the screen-reader text styles.
- Removed dead code and unused variables flagged by ESLint in the `.github/agents` scripts.
- Excluded local worktree and scratch directories from Jest discovery.
- Fixed the Playwright ARIA snapshot indentation and replaced the non-existent `test.info().log` API with test annotations.
- Removed the committed `playwright-report/index.html` build artifact and fixed the `.gitignore` patterns whose trailing comments stopped them from matching.

### Security

- Updated vulnerable transitive npm dependencies with `npm audit fix`.
- Upgraded the JavaScript toolchain (`@wordpress/scripts` 38, `@wordpress/env` 12, ESLint 10, Stylelint 18, Jest 30.5, `markdownlint-cli` 0.50, `@typescript-eslint` 8, `@wordpress/e2e-test-utils-playwright` 3.5): `npm audit` went from 114 advisories (3 critical, 35 high) to 39 (0 critical, 0 high), and `npm audit --omit=dev` reports 0.
- The Playwright workflow now activates the theme and enables pretty permalinks, so the e2e tests run against this theme instead of the WordPress default.

## [0.2.0] - 2025-10-10

> Release PR: [#9](https://github.com/lightspeedwp/ai-block-theme-template/pull/9)

### Added

- Introduced automated workflows for release management and changelog updates.
- Enhanced GitHub Actions for issue and PR labeling, project synchronization, and default issue type assignment.
- Standardised **design token system** (semantic colour palette: `base`, `contrast`, `primary`, `neutral-*`, `accent-*`).
- Numeric **fluid typography scale** (`font-size-100` → `font-size-900`) with explicit min/max clamp bounds to prevent hierarchy inversion.
- Expanded **fluid spacing scale** (`spacing-10` → `spacing-100`) using progressive clamp ratios.
- New **section style variations**:  
  `section-base`, `section-contrast`, `section-soft`, `section-accent-primary`, `section-accent-warm`,  
  `section-hero-light`, `section-hero-dark`, `section-cta`, `section-cards`, `section-muted`.
- Additional **template part registrations** in `theme.json` (menu, hero, breadcrumbs, post-meta, author-card, share-actions, mobile panels, etc.).
- **Pattern stubs** (heroes, queries, post/author cards, menu panels, share actions, post meta).
- **Migration scripts** (`migrate-patterns.sh`, `migrate-patterns.php`) to reorganize patterns and normalise headers & slugs.
- **Naming Scheme Implementation Report** (`docs/naming-scheme-implementation-report.md`) documenting rationale, governance, QA results.
- Block pattern category & template part area registrations (`pattern-categories-and-template-part-areas.php`).
- Fluid-aware section style JSON partials using only preset tokens (no raw hex values).

### Changed in v0.3.0

- Updated `.gitignore` to ensure proper exclusion of `/tests`, `/vendor`, and `/node_modules` directories.
- Refined `.gitattributes` for consistent file handling across platforms.
- Replaced legacy spacing slug references (e.g. `var:preset|spacing|50`) with new `var:preset|spacing|spacing-50` schema across patterns and parts.
- Updated `theme.json`:
  - Introduced semantic + scale-based palette; removed ad‑hoc colour identifiers.
  - Replaced prior font size presets with numeric fluid scale.
  - Converted all pattern / section padding & gaps to spacing tokens (removed hard-coded px except inside clamp definitions).
- Normalised pattern headers into canonical `lsx-design/*` namespace with Block Types & Categories.
- Refactored hero & CTA patterns to use upper-tier fluid spacing tokens and high-tier font sizes.

### Fixed in v0.3.0

- Resolved issues with `.gitattributes` misinterpreting comments as invalid attribute names.
- Prevented **typographic hierarchy drift** at extreme viewports by enforcing explicit min/max clamp bounds per font size.
- Unified spacing approach reduced risk of inconsistent vertical rhythm across patterns.

### Security in v0.3.0

- No security-related changes in this version.

---

> Release PR: [#8](https://github.com/lightspeedwp/ai-block-theme-template/pull/8)

### Added in v0.3.0

- Standardised **design token system** (semantic colour palette: `base`, `contrast`, `primary`, `neutral-*`, `accent-*`).
- Numeric **fluid typography scale** (`font-size-100` → `font-size-900`) with explicit min/max clamp bounds to prevent hierarchy inversion.
- Expanded **fluid spacing scale** (`spacing-10` → `spacing-100`) using progressive clamp ratios.
- New **section style variations**:  
  `section-base`, `section-contrast`, `section-soft`, `section-accent-primary`, `section-accent-warm`,  
  `section-hero-light`, `section-hero-dark`, `section-cta`, `section-cards`, `section-muted`.
- Additional **template part registrations** in `theme.json` (menu, hero, breadcrumbs, post-meta, author-card, share-actions, mobile panels, etc.).
- **Pattern stubs** (heroes, queries, post/author cards, menu panels, share actions, post meta).
- **Migration scripts** (`migrate-patterns.sh`, `migrate-patterns.php`) to reorganize patterns and normalise headers & slugs.
- **Naming Scheme Implementation Report** (`docs/naming-scheme-implementation-report.md`) documenting rationale, governance, QA results.
- Block pattern category & template part area registrations (`pattern-categories-and-template-part-areas.php`).
- Fluid-aware section style JSON partials using only preset tokens (no raw hex values).

### Changed

- Replaced legacy spacing slug references (e.g. `var:preset|spacing|50`) with new `var:preset|spacing|spacing-50` schema across patterns and parts.
- Updated `theme.json`:
  - Introduced semantic + scale-based palette; removed ad‑hoc colour identifiers.
  - Replaced prior font size presets with numeric fluid scale.
  - Converted all pattern / section padding & gaps to spacing tokens (removed hard-coded px except inside clamp definitions).
- Normalised pattern headers into canonical `lsx-design/*` namespace with Block Types & Categories.
- Refactored hero & CTA patterns to use upper-tier fluid spacing tokens and high-tier font sizes.

### Deprecated

- *(None.)*  
  *Note:* If legacy aliases for spacing or font sizes are later reintroduced for backwards compatibility, list them here.

### Removed

- Implicit / undocumented spacing slugs (`30`, `40`, etc.) superseded by explicit `spacing-XX`.
- Inline hex colour references (white/black) where semantic tokens now exist.

### Fixed

- Prevented **typographic hierarchy drift** at extreme viewports by enforcing explicit min/max clamp bounds per font size.
- Unified spacing approach reduced risk of inconsistent vertical rhythm across patterns.

### Security

- No security-related changes in this version.

---

## Links

- `[Unreleased]` compare: [Compare v0.3.0...HEAD](https://github.com/lightspeedwp/ai-block-theme-template/compare/v0.3.0...HEAD)
- `[0.3.0]` diff: [Compare v0.2.0...v0.3.0](https://github.com/lightspeedwp/ai-block-theme-template/compare/v0.2.0...v0.3.0)
- Release PR: [#9](https://github.com/lightspeedwp/ai-block-theme-template/pull/9)

---

## [0.1.0] - 2025-09-26

🎉 **Initial Release** - AI-Enhanced WordPress Block Theme Template

This initial release provides a complete foundation for modern WordPress block theme development enhanced with AI tools, comprehensive testing, and industry best practices. (Full details retained from original entry.)

---

## Links for v0.1.0

- `[Unreleased]` compare: <https://github.com/lightspeedwp/ai-block-theme-template/compare/v0.2.0...HEAD>
- `[0.2.0]` diff: <https://github.com/lightspeedwp/ai-block-theme-template/compare/v0.1.0...v0.2.0>
- Release PR: <https://github.com/lightspeedwp/ai-block-theme-template/pull/8>

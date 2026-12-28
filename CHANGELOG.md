# Changelog

All notable changes to **FileManGL** are documented in this file.

The format is inspired by [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-26

### Added
- **Redesigned Documentation Portal**: Apple-style centered documentation portal with a categorized short sidebar (`Guide`, `Backend`, `Architecture`) and localized portal UI copy (`TR`, `EN`, `DE`, `RU`).
- **UI Controls**: Flag-free language switcher and WebGL quality toggle, with raw URLs removed from interface copy.
- **SEO & GEO Assets**: Added structured data, SEO metadata, and public AI-readable documentation files (`public/llms.txt`, `public/llms-full.txt`, `public/facts.html`).
- **Docs i18n & Portal Modularization**: Extracted documentation section titles into locale JSON dictionaries, separated sidebar resize logic, constants, styles, and types into dedicated modules, and added fallback handling in `t()` when used outside `I18nProvider` (#3).

### Testing
- Added unit tests for i18n documentation key parity, portal behavior, and the sidebar resize hook; updated assertions for the redesigned Apple-style docs portal and toggles.

## [1.1.0] - 2026-11-21

### Added
- **Configurable File Icon Packs**: Added `FileIconPack` (`'win11' | 'macos' | 'material' | 'neon' | 'minimal'`) to `IFileManagerConfig` (`iconPack`, default `'win11'`) and `WindowsExplorerViews`.

## [1.0.9] - 2026-11-21

### Fixed
- **Toolbar Dropdown Menus**: Refined alignment, truncation, spacing, icon shrink protection, and menu width (`w-72`) for the explorer's Sort, Group, and View menus.

## [1.0.8] - 2026-11-21

### Changed
- **Container-Aware Responsive Layout**: Added `ResizeObserver`-based compact width detection (`isCompactWidth < 720px`) in `<FileManGL />` so the folder tree drawer and benchmark badge respond to container size rather than viewport breakpoints alone.

## [1.0.7] - 2026-11-11

### Maintenance
- Maintenance release and package version synchronization across `package.json` and `package-lock.json`.

## [1.0.6] - 2026-11-11

### Added
- **Automated Release Pipeline**: Added `publish.bat` to automate version bumping, demo/library builds, npm publishing, Git tagging/pushing, and live deployment to `filemangl.truncgil.com`.

### Fixed
- Normalized `deploy.sh` to pure LF line endings for reliable remote execution on Linux servers.

## [1.0.5] - 2026-10-22

### Added
- **Theme Inheritance & Customization**: Added `borderRadius`, `fontScale`, `accentColor`, and `inheritHostTheme` to `IFileManagerConfig`.
- **Full-Width Resizable Documentation Portal**: Upgraded documentation portal layout and added Trunçgil signature branding.
- **CI / npm Publishing**: Added OIDC Trusted Publishing support with `npm@latest` in the `npm-publish` workflow.

## [1.0.4] - 2026-10-22

### Added
- **Library Bundle & CLI**: Packaged ESM, CJS, CSS, and `.d.ts` builds with the `filemangl` / `create-filemangl` CLI and npm publish workflow.
- **SOLID Core & VFS**: Implemented domain contracts, VFS drivers, seed file system, and two-tier `ThumbnailCacheService` (L1 LRU + L2 IndexedDB).
- **Windows 11 Explorer UI**: Added explorer views, dialogs, configurator, preview modals, and glassmorphic styling.
- **WebGL2 Engine**: Added 60 FPS 3D Spatial Cosmos viewport, Cushion Treemap, and GLSL Image Shader Studio.
- **Hybrid Security Engine**: Implemented NTFS ACL + POSIX permission engine with folder locks and quota management.
- **i18n**: Added multi-language provider and locale dictionaries for English (`en`), Turkish (`tr`), German (`de`), and Russian (`ru`).
- **Documentation, Branding & Tests**: Added interactive documentation portal, 3D Fluent folder logo (`FileManGLLogo`), README, and unit/integration test suites.

[1.1.1]: https://github.com/umitunc/filemangl/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/umitunc/filemangl/compare/v1.0.9...v1.1.0
[1.0.9]: https://github.com/umitunc/filemangl/compare/v1.0.8...v1.0.9
[1.0.8]: https://github.com/umitunc/filemangl/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/umitunc/filemangl/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/umitunc/filemangl/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/umitunc/filemangl/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/umitunc/filemangl/releases/tag/v1.0.4

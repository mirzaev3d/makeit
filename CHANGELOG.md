# Changelog

Notable changes to MakeIt. Versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Seven presentation templates in the style of Nuxt UI, 40 pages in English and Russian, and a **Nuxt style** filter on the start screen
- Eight page layouts: hero, feature grid, plans, questions, key figures, changelog, roadmap board and chat
- Three themes: Mint Slate, Volt Zinc and Sky Slate
- Command search with `Ctrl+K` for menu commands, pages and templates
- Main colour, greys and corner size for the light and dark interface

### Changed

- The interface follows the look of Nuxt UI. Only the main action of a view is solid; switched-on controls use a soft tint

### Fixed

- Coloured words and button labels were drawn too small in template previews

## [1.0.0] - 2026-12-28

First release.

### Included

- Page editor with frames, layers, nested groups, master page, rulers, guides, column grid and six units
- 25 templates and 55 themes, with a theme gallery
- Text, buttons, shapes, vector paths, tables, charts, counters, galleries, carousel, before/after, video, audio, maps, 3D models and widgets
- 10,361 built-in icons, 1,000 stickers and the Google Fonts catalogue
- 59 entrance animations, 18 loops, 20 page transitions and 14 navigation designs
- PDF pages linked to their file, with a Links panel
- AI assistant for slides, text, pictures and chat
- Export to project HTML, interactive HTML, PDF, PowerPoint, PNG, JPG and JSON
- Interface in English and Russian, in white, black or custom colours

### Fixed before release

- PNG and JPG export failed when MakeIt was embedded in a site with strict security rules
- Reopening MakeIt, or opening a template or file, no longer replaces the automatic draft before you edit something
- Line, area, pie and donut charts keep their kind in PowerPoint export instead of becoming column charts

### Known limits

- AI services with an API key, stock photo search, Google Drive sign-in and live map tiles are not fully tested

[1.0.0]: https://github.com/mirzaev3d/makeit/releases/tag/v1.0.0

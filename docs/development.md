# Building and changing MakeIt

[User guide](README.md)

## Build

You need Node.js with npm, and Python 3. npm supplies the libraries and fonts. The build uses only the Python standard library.

```bash
npm ci --ignore-scripts
python3 src/build.py        # writes dist/MakeIt.html
```

`dist/` is not committed. The built file is attached to each release. Never edit it by hand: change `src/` and build again.

## Folders

| Path | Contents |
|---|---|
| `src/` | Editor source and `build.py` |
| `src/d2/`, `src/grad/`, `src/deckimg/` | Icon packs, gradients, and screenshots used by the built-in MakeIt template |
| `tests/` | Browser checks (`qa*.py`) |
| `tools/` | Scripts that generate icons, gradients, themes, the font list and screenshots |
| `docs/` | This guide |

## How the build works

`build.py` fills the `{{...}}` placeholders in `editor_body.html` and writes one file. All editor modules run inside **one function**, joined in this order:

`editor.js` → `editor_ext` → `editor_tpl` → `editor_v3` … `editor_v9` → `editor_ai` → `editor_v10` → `editor_decks` → `editor_v11` → `editor_v12` → `editor_v13`

This has three consequences:

- Modules see each other's variables, so two top-level names that clash stop the whole program.
- Later modules extend earlier functions by reassigning them. The last definition wins, so search for every definition before you fix one.
- A feature that needs its own module should be loaded after the current last one.

## Main modules

| File | Purpose |
|---|---|
| `core.js` | Draws elements and pages; themes, assets, maps, galleries |
| `motion.js` | Animations and page transitions |
| `player.js` | Presenting, and the player in exported HTML |
| `three_bundle.js`, `three_rt.js` | Three.js and 3D models |
| `editor.js` | State, selection, dragging, text editing, inspector, history, base of export |
| `editor_ext.js` | Panels, pen tool, PDF and image import, export window, PowerPoint |
| `editor_tpl.js` | More layouts and templates |
| `editor_v3.js` | Saving, frame bar, tables, video |
| `editor_v4.js`, `editor_v5.js` | Galleries, import from links; Motion panel |
| `editor_v6.js` | Page strip, pages overview, image styles |
| `editor_v7.js` | 3D, audio, widgets, 2GIS, chart data, React Icons, stock search |
| `editor_v8.js` | Image organiser, map tools, movable panels, layered PDF, PowerPoint animation |
| `editor_v9.js` | Units, page size, library, Google Drive, navigation designs, interface size |
| `editor_ai.js` | AI assistant |
| `editor_v10.js` | Nested groups, Replace window, interface colours |
| `editor_decks.js` | The MakeIt presentation template |
| `editor_v11.js` | Google Fonts, theme gallery, icon and sticker library |
| `editor_v12.js` | Linked PDF files and the Links panel |
| `editor_v13.js`, `nuxt.css` | Interface colours after Nuxt UI, command palette, Nuxt style templates |
| `i18n*.js` | Interface text |

## Document format

A project is JSON stored in the `<script id="project">` element of the saved HTML.

- `doc`: `id, title, w, h, theme, pages[], master, styles[], guides, grid, transition, trans, nav, assets, assetMeta, folders, dark`
- `page`: `id, bg, elements[], transition`
- every element: `id, type, x, y, w, h, rot, opacity`, and optionally `name, locked, hidden, anim, gid, gs`

Sizes are in pixels. Other units only change how they are shown. A colour is a hex value or a theme token such as `accent`, which follows the theme.

## Rules for changes

1. Old projects must still open. Don't rename or remove element fields. Make new fields optional.
2. End every action that changes the document with `commit()`. Without it, undo and autosave miss the change. Add new top-level document fields to `SNAPKEYS`.
3. Don't rename the browser storage keys (`maket-studio`, `makeit-*`, `maket-ui-lang`), or people lose their drafts and settings.
4. Interface text needs both English and Russian. In `i18n_v3.js` and later the order is `[en, ru]`. In `i18n.js` and `i18n_ext.js` it is `[uz, ru, en]`; the first slot is a leftover and is not shown.
5. Russian text is longer. Check that it fits.
6. Source files must not contain `</script`. The build stops if they do.
7. Don't bundle photos, logos or other people's artwork. Record the license of any new icon, font or library in `THIRD_PARTY_NOTICES.md`.
8. Keep the `data:` wrapper around `fetch` at the top of `editor.js`. PNG and JPG export need it when the page is embedded in a site with strict security rules.

## Tests

The checks drive the built file in Google Chrome at `/usr/bin/google-chrome`.

```bash
pip install playwright reportlab pillow
python3 src/build.py
cd tests && mkdir -p qa
python3 qa_files.py         # sample PDF files
python3 qa38.py
```

| Script | Covers |
|---|---|
| `qa22` | Themes, overall look, exported HTML |
| `qa32` | Built-in presentation templates |
| `qa34`, `qa35` | Groups, Replace, export, React Icons |
| `qa36`, `qa37` | Theme gallery, fonts, icon library |
| `qa38` | Linked PDF: place, update, undo, reopen, relink |
| `qa41` | Automatic draft, chart kinds in PowerPoint export |
| `qa42` | Nuxt style templates, interface colours, command palette |
| `qa40` | Russian dark interface, permissions, Replace with a PDF |

These scripts print results and save screenshots to `tests/qa/`. Except for `qa41` and `qa42`, they exit with code 0 even when something looks wrong, so read the output. An empty list `[]` means no page errors. Look at the screenshots too.

To retake the pictures in this guide, run `python3 tools/screenshots.py`.

## Release

1. Update `CHANGELOG.md` and the version in `package.json`.
2. Build, run the tests, and open `dist/MakeIt.html` to check it.
3. Commit, then create a GitHub release with a `vX.Y.Z` tag and attach `dist/MakeIt.html`.

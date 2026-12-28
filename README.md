# MakeIt

A layout and presentation editor that runs in the browser as one HTML file. Open it, design pages with frames, layers and exact measurements, add motion, and export to interactive HTML, PDF, PowerPoint, PNG or JPG.

There is nothing to install, no account and no server.

![The MakeIt editor with a business deck open](docs/images/editor.jpg)

## Get started

1. Download `MakeIt.html` from the [latest release](../../releases/latest).
2. Open it in Chrome or Edge on a computer.
3. Pick a template or a page size, then edit.
4. Press `Ctrl+S` to save the project, or `Ctrl+E` to export it.

The [user guide](docs/README.md) covers every panel and tool.

## What it does

| Area | Included |
|---|---|
| Pages | 25 templates, 55 themes, screen, print, large-format and social sizes, 6 units, master page, rulers, guides, column grid |
| Elements | Text, buttons, shapes, pen and pencil paths, images, video, audio, tables, charts, counters, 16 galleries, before/after, maps, 3D models, widgets |
| Icons and fonts | 10,361 icons and 1,000 stickers built in, 6 built-in font families, plus the Google Fonts catalogue online |
| Motion | 59 entrance animations, 18 looping effects, 20 page transitions, 14 slide navigation designs |
| Import | PDF, Word, PowerPoint, images, video, CSV, KML, GPX, GeoJSON, 3D files |
| AI | Turns your files into editable slides through Claude, ChatGPT, Gemini, DeepSeek or OpenRouter |
| Export | Project HTML, interactive HTML, PDF, PowerPoint, PNG, JPG, JSON |

The interface is in English and Russian, with white, black and custom colours.

## Works offline, with some exceptions

Editing, saving, presenting and every export format work without the internet. Maps, stock photos, web video, Google Fonts, Google Drive and AI services need a connection, and some need your own key. See [Online services and privacy](docs/online-services.md).

## Documentation

- [User guide](docs/README.md)
- [Keyboard shortcuts](docs/shortcuts.md)
- [Troubleshooting and limits](docs/troubleshooting.md)
- [Building and changing MakeIt](docs/development.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md) and [security](SECURITY.md)

## Build from source

You need Node.js with npm, and Python 3.

```bash
npm ci --ignore-scripts
python3 src/build.py
```

The result is `dist/MakeIt.html`. Edit the files in `src/`, never the built file.

## License

No open-source license has been chosen yet, so all rights to the MakeIt source are reserved by its author. Bundled fonts, icons and libraries keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

# Adwaita for HTML

libadwaita 1.5 (GNOME 46) look for web pages. Colors and sizes match
libadwaita and the GNOME HIG palette.

## Files
- `adwaita.css` – the library (CSS variables, light/dark, widgets)
- `icons.css`   – 73 common [Lucide](https://lucide.dev) icons as `.icon-*` classes (34 KB). Each has its
  Lucide name (`icon-search`), and many also have a GNOME-style alias (`icon-edit-find`).
- `icons-all.css` – all 1,539 Lucide icons (about 760 KB, or about 75 KB gzipped). Use it instead of `icons.css` when you need more icons.
- `icons/`      – every icon as a separate SVG file
- `icons.html`  – searchable icon browser; click an icon to copy its HTML
- `tools/build-icons.py` – regenerates all the icon files from a newer Lucide release
- `fonts/`      – Cantarell (GNOME 46 UI font) and Source Code Pro (monospace) as WOFF2, so pages look the same on Windows, macOS and Linux
- `adwaita.js`  – optional helpers: `Adw.toast()`, `Adw.setTheme()`, `Adw.setAccent()`, slider fill, popover placement
- `index.html`  – demo / widget gallery

## Use
```html
<html data-theme="dark" data-accent="purple">   <!-- both optional -->
<link rel="stylesheet" href="adwaita.css">
<link rel="stylesheet" href="icons.css">
<script src="adwaita.js" defer></script>
<body class="adw">
```

| GTK / libadwaita            | HTML |
|-----------------------------|------|
| AdwHeaderBar                | `<header class="headerbar"><div class="start">…</div><div class="title"><span class="t">Title</span></div><div class="end">…</div></header>` |
| suggested / destructive / flat / pill / circular | `<button class="suggested-action">` etc. |
| `.linked`, AdwToggleGroup   | `<div class="linked">`, `<div class="toggle-group">` with `aria-pressed` buttons |
| GtkEntry                    | `<input>`; with an icon: `<label class="entry"><i class="adw-icon icon-edit-find"></i><input></label>` |
| GtkSwitch                   | `<input type="checkbox" class="switch">` |
| AdwPreferencesGroup + boxed list | `.preferences-group` > `.boxed-list` > `.row` (`.labels > .title/.subtitle`, `.prefix`, `.suffix`) |
| AdwActionRow / EntryRow / ExpanderRow | `.row.activatable`, `.row.entry-row`, `<details class="expander-row">` |
| AdwNavigationSplitView      | `.split-view` > `.sidebar-pane` + `.content-pane`, sidebar list `.navigation-sidebar` |
| AdwAlertDialog / AdwDialog  | `<dialog class="alert-dialog">`, `<dialog class="adw-dialog">` |
| AdwToast                    | `Adw.toast('Text', {button:'Undo', onClick(){}})` |
| AdwStatusPage, AdwBanner, AdwAvatar | `.status-page`, `.banner`, `.avatar` |
| Popover menu                | `<div popover id="m" class="popover menu">` + `<button popovertarget="m">` |
| Typography                  | `.title-1…4`, `.heading`, `.caption`, `.dim-label`, `.monospace` |

All named colors are CSS variables, for example `--accent-bg-color`, `--window-bg-color`,
`--card-bg-color` and `--blue-3`.

## License
**MIT**. See [LICENSE](LICENSE).

The fonts in `fonts/` are under the **SIL Open Font License 1.1**, which allows
bundling them with any software:
- Cantarell 0.303, © The Cantarell Project Authors. See [fonts/LICENSE-Cantarell.txt](fonts/LICENSE-Cantarell.txt).
- Source Code Pro (variable, Latin + Latin Extended), © Adobe. See [fonts/LICENSE-SourceCodePro.txt](fonts/LICENSE-SourceCodePro.txt).

Keep `fonts/` next to `adwaita.css`, because the `@font-face` rules use relative paths.

The icons (`icons/*.svg`, `icons.css`, `icons-all.css` and `icons-list.js`) are from
[Lucide](https://lucide.dev) v0.460.0 under the **ISC License**, a permissive
license equivalent to MIT. See [icons/LICENSE](icons/LICENSE).

To update the icons to a newer Lucide release:
```sh
curl -L https://registry.npmjs.org/lucide-static/-/lucide-static-<version>.tgz | tar xz
python3 tools/build-icons.py package
```
To add an icon to the small `icons.css`, put its Lucide name in `SUBSET_EXTRA`
in `tools/build-icons.py` and run the script again.

This project is not affiliated with or endorsed by the GNOME Project.

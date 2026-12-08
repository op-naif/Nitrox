<div align="center">

<img src="icons/icon128.png" width="84" alt="Nitrox logo">

# Nitrox

**A better new tab for your bookmarks — customizable glass groups and a clean workspace.**

[Website](https://nitroxext.lovable.app) · [Report a bug](../../issues/new?template=bug_report.md) · [Request a feature](../../issues/new?template=feature_request.md)

</div>

\---

Nitrox replaces Chrome's new tab page with a calm, local-first bookmark workspace. Organize links into **pages** and **groups**, put them behind glass over your own wallpaper, and make the whole thing yours. Everything is stored on your device — no account, no sync server, no tracking.

## Features

**Organize**

* Pages (separate desks) and groups of bookmarks, with drag-and-drop reordering
* Context-aware right-click menus on bookmarks, groups, page tabs, text fields and empty space
* Star, duplicate, move, blur any single group or bookmark
* Search your bookmarks, or switch the top box to web search
* Save any page or link from the toolbar popup or Chrome's own right-click menu (**Save to Nitrox**)
* Import a bookmarks HTML export (Chrome, Edge, Firefox, Safari)

**Glass \& looks**

* Five glass styles: Frost, Crystal, **Liquid** (WebGL lens refraction), Smoke, Matte
* Glass tint — global, per page and per group — plus blur, opacity, colour richness, edge and shine controls
* Dark and light themes, accent colours, corner roundness, interface size
* 24 font pairings plus separate fonts for bookmark names, group titles and the clock
* Big clock above your groups with its own font, size, colour, seconds, date format and greeting
* Readability helper: Nitrox tells you when text is hard to read and asks before changing it

**Wallpapers**

* Built-in wallpapers, animated "living" backgrounds that follow your cursor, gradients and colours
* Drag-and-drop your own images and videos (videos up to 3 GB are streamed, not loaded into memory)
* Suggested accent colours picked from the wallpaper

**Your data**

* Encrypted backups (`.nxbackup`), optionally password-locked; restores everything including settings and wallpapers
* Older unencrypted exports still import
* Local storage only (IndexedDB + `chrome.storage.local`)

## Install (from source)

There is no build step — the repository *is* the extension. 

1. Clone or download this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the repository folder (the one containing `manifest.json`).
4. Open a new tab.
\_\_OR\_\_
You can just download the built extension zip from the repo directory or website and drag and drop to load the zip.

> Works in Chromium-based browsers that support Manifest V3 (Chrome, Edge, Brave, Opera, …).

## Project structure

```
manifest.json     Manifest V3 definition (new-tab override, popup, service worker)
index.html        The new-tab page: markup + all CSS
script.js         The app: state, rendering, settings, wallpapers, glass engine, backups, tour
popup.html/js     The toolbar popup ("Save to Nitrox")
background.js     Service worker: right-click "Save to Nitrox" menu
ui-kit.js/css     Shared custom dropdown + colour picker components
icons/            Extension icons
wallpapers/       Built-in wallpapers (see NOTICE.md)
```

### How things fit together

* **State** lives in IndexedDB (with a small `localStorage` mirror for fast start-up). Saves from the popup and the right-click menu go through a queue in `chrome.storage.local` (`nitroxQueue`) that any open Nitrox tab merges live, so an already-open tab never overwrites them.
* **Liquid glass** is a WebGL fragment shader on a full-screen canvas that paints the wallpaper and the glass under each card. It only redraws while something moves, has a Low-power mode, and falls back to simple CSS glass when a wallpaper can't be used as a texture.
* **Backups** use an opaque container (`NXB2`): AES-256-GCM, optional PBKDF2-SHA-256 password key, gzip-compressed payload.

## Permissions

|Permission|Why|
|-|-|
|`storage`|Save the save-queue and context-menu index (`chrome.storage.local`)|
|`contextMenus`|The right-click **Save to Nitrox** menu|
|`activeTab`|Read the current tab's title and URL when you use the popup|
|`unlimitedStorage`|Let large wallpaper videos be stored without hitting quota|

## Privacy

Nitrox has no servers, no accounts and no analytics. Your bookmarks, settings and wallpapers never leave your device. The only network requests are:

* **Google Fonts** (`fonts.googleapis.com`) — to load the selected typefaces
* **Google favicon service** (`www.google.com/s2/favicons`) — to show a site's icon for each bookmark

See [PRIVACY.md](PRIVACY.md).

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code: [MIT](LICENSE) © NAiF. Third-party assets (built-in wallpapers, fonts, the liquid-glass shader inspiration) are **not** covered by the MIT license — see [NOTICE.md](NOTICE.md).

\---

<div align="center">Made by <a href="https://opnaif.vercel.app"><b>NAiF</b></a></div>


# Privacy

Nitrox is local-first.

- **Your data stays on your device.** Pages, groups, bookmarks, settings and wallpapers are stored in your browser's IndexedDB and `chrome.storage.local`. Nothing is sent to the author or any server operated by the author.
- **No accounts, no analytics, no tracking, no ads.**
- **Backups** are files you create and keep. They are always encrypted; adding a password adds extra protection (AES-256-GCM, PBKDF2-SHA-256). There is no password recovery.

## Network requests

| Host | Purpose |
|---|---|
| `fonts.googleapis.com` / `fonts.gstatic.com` | Load the typefaces you select |
| `www.google.com/s2/favicons` | Fetch each bookmark's site icon (the site's domain is sent to Google) |
| The sites you bookmark | Only when you open a bookmark |

If a wallpaper is set from a URL, that URL is requested by your browser.

## Permissions

`storage`, `contextMenus`, `activeTab` and `unlimitedStorage` are used only for the features described in the README.

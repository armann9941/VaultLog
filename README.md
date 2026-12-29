# VaultLog 3.0 — Personal Life Archive

A client-side personal archive app, split into maintainable HTML, CSS, and JavaScript files for GitHub.

## Run locally

Because the app uses browser storage and registers a service worker, open it through a local HTTP server rather than `file://`.

Using Python:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy with GitHub Pages

1. Create a GitHub repository (for example, `vaultlog`).
2. Upload the contents of this folder to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Open the published URL after GitHub Pages finishes deploying.

## Project structure

```text
vaultlog/
├── index.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── .gitignore
├── css/
│   └── styles.css
└── js/
    ├── 01-utilities--xss-escape-toast-svg-fallback-mark.js
    ├── 02-indexeddb-storage-layer-v2-with-snapshots-sav.js
    ├── 03-core-categories-sample-data.js
    ├── 04-modular-cover-image-discovery-service.js
    ├── 05-web-crypto-private-vault-pbkdf2---aes-gcm---t.js
    ├── 06-application-state-snapshots.js
    ├── 07-navigation-saved-views.js
    ├── 08-command-palette-cmd-ctrl---k.js
    ├── 09-rendering-views.js
    ├── 10-entry-modal-cover-discovery-detail-drawer-wit.js
    ├── 11-bootstrap-migration-offline-pwa-hook.js
    └── tailwind-config.js
```

## Notes

- The JavaScript files are loaded in numbered order. Keep this order because the app currently shares state and functions between classic scripts.
- Tailwind CSS, Lucide, Chart.js, and Google Fonts are still loaded from their CDNs, so an internet connection is needed for those dependencies.
- App data is stored locally in the browser using IndexedDB. Export your archive regularly; browser-local data is not automatically synced to GitHub.
- Do not commit private exports or personal archive data.

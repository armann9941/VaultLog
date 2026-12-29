# VaultLog 3.0 — Personal Life Archive

\<p align="center">
&#x20; \<strong>Your life. Your memories. Your archive.\</strong>
\</p>

\<p align="center">
&#x20; A private, offline-first personal archive to organize, preserve, and rediscover the important parts of your life.
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Version-3.0-blue?style=for-the-badge](https://img.shields.io/badge/Version-3.0-blue?style=for-the-badge)" alt="Version 3.0">
&#x20; \<img src="[https://img.shields.io/badge/Platform-Web-brightgreen?style=for-the-badge](https://img.shields.io/badge/Platform-Web-brightgreen?style=for-the-badge)" alt="Web">
&#x20; \<img src="[https://img.shields.io/badge/Storage-IndexedDB-orange?style=for-the-badge](https://img.shields.io/badge/Storage-IndexedDB-orange?style=for-the-badge)" alt="IndexedDB">
&#x20; \<img src="[https://img.shields.io/badge/License-MIT-lightgrey?style=for-the-badge](https://img.shields.io/badge/License-MIT-lightgrey?style=for-the-badge)" alt="License">
\</p>

---

## Overview

**VaultLog** is a client-side personal life archive designed to help you store, organize, and manage your personal information in one place.

Instead of scattering memories, records, notes, and important details across different applications, VaultLog brings everything together in a structured and searchable digital archive.

Built with standard web technologies, VaultLog runs directly in your browser without requiring a traditional backend server.

Version 3.0 introduces a modular project structure, improved storage architecture, private vault capabilities, and an offline-ready Progressive Web App experience.

## Features

### Personal Archive

- Organize personal information into dedicated categories.
- Create, edit, and manage archive entries.
- Attach cover images to entries.
- Discover and revisit stored information through organized views.
- Navigate your archive using saved views and application navigation.

### Data Management

- Browser-based persistent storage using IndexedDB.
- Automatic application state snapshots.
- Data export and backup support.
- Migration support for application updates.
- No mandatory account registration or backend database.

### Privacy & Security

- Client-side architecture.
- Private vault functionality.
- Password-based encryption using Web Crypto API.
- PBKDF2 key derivation.
- AES-GCM authenticated encryption.
- Personal archive data remains in your browser unless you explicitly export or share it.

### User Experience

- Command palette with `Ctrl + K` / `Cmd + K`.
- Responsive interface.
- Interactive views and detail drawers.
- Toast notifications.
- Offline support through a service worker.
- Installable PWA support.

## Screenshots

\<!-- Add screenshots of your application here -->

\<p align="center">   \<em>Application screenshots coming soon.\</em> \</p>

## Tech Stack

| Technology       | Purpose                             |
| ---------------- | ----------------------------------- |
| HTML5            | Application structure               |
| CSS3             | Styling and responsive layouts      |
| JavaScript       | Application logic and functionality |
| IndexedDB        | Local persistent data storage       |
| Web Crypto API   | Encryption and private vault        |
| Service Workers  | Offline functionality               |
| Web App Manifest | PWA installation                    |
| Tailwind CSS     | Utility-based styling               |
| Lucide           | Icons                               |
| Chart.js         | Data visualization                  |
| Google Fonts     | Typography                          |

## Project Structure

VaultLog 3.0 uses a modular architecture to keep the application easier to understand, maintain, and extend.

```text
vaultlog/
│
├── index.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── .gitignore
│
├── css/
│   └── styles.css
│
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

### JavaScript Module Loading

The JavaScript files are currently organized as numbered classic scripts.

They are loaded sequentially because some modules depend on functions, variables, and application state defined by earlier scripts.

**Important:** Preserve the numbered loading order when modifying `index.html` or adding new modules.

## Getting Started

### Requirements

- A modern web browser (Chrome, Edge, Firefox, or Safari).
- Python or another local HTTP server.
- Internet connection for externally hosted libraries and fonts.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/vaultlog.git
```

### 2. Open the project directory

```bash
cd vaultlog
```

### 3. Start a local server

Using Python:

```bash
python -m http.server 8000
```

### 4. Open VaultLog

Visit:

```text
http://localhost:8000
```

**Why use a local server?**

VaultLog uses browser storage and service workers. Running it through HTTP rather than directly opening `index.html` using `file://` ensures these browser features work correctly.

## Deploying to GitHub Pages

VaultLog can be hosted using GitHub Pages.

### Deployment Steps

1. Create a new GitHub repository named `vaultlog`.
2. Upload all project files and folders to the repository root.
3. Open the repository's **Settings**.
4. Navigate to **Pages**.
5. Under **Build and deployment**, select `Deploy from a branch`.
6. Select the `main` branch and `/ (root)` directory.
7. Click **Save**.

Once deployment is complete, your application will be available at:

```text
https://armann9941.github.io/vaultlog/
```

## Data Storage & Privacy

VaultLog currently uses **IndexedDB**, a browser-native database, to store archive information locally.

This means:

- Your data is stored in the browser on your device.
- Refreshing or reopening the application does not normally erase saved records.
- GitHub Pages only hosts the application files; it does not store your personal archive data.
- Different browsers and devices do not automatically share the same archive.
- Clearing browser data may permanently remove locally stored information.

### Backup Recommendations

Export your archive regularly and keep backups in a secure location.

Never commit personal archive exports, passwords, encryption keys, or other sensitive information to a public GitHub repository.

### Cloud Storage

Cloud synchronization is not currently provided by the basic client-side architecture.

Future integrations could support optional synchronization through services such as Google Drive or other cloud storage providers.

## External Dependencies

Some application resources are loaded from external CDNs:

- Tailwind CSS
- Lucide
- Chart.js
- Google Fonts

An internet connection is required to load these external resources unless they are subsequently bundled or cached locally.

## Development Notes

When contributing or modifying VaultLog:

1. Keep the existing JavaScript loading order intact.
2. Avoid duplicating shared application functions.
3. Maintain compatibility with existing IndexedDB data.
4. Test storage operations before modifying database structures.
5. Verify private vault encryption and decryption functionality.
6. Test service worker updates and offline behavior.
7. Keep personal data and private exports out of version control.

## Roadmap

Potential future improvements:

- [ ] Optional cloud backup and synchronization.
- [ ] Google Drive integration.
- [ ] Cross-device archive synchronization.
- [ ] Improved backup and restore system.
- [ ] More archive categories and customization.
- [ ] Advanced search and filtering.
- [ ] Enhanced privacy and security controls.
- [ ] Improved mobile experience.
- [ ] Additional data visualization and archive insights.

## Contributing

Contributions, suggestions, and bug reports are welcome.

If you would like to contribute:

1. Fork this repository.
2. Create a new feature branch.
3. Make your changes.
4. Test the application locally.
5. Submit a pull request with a description of your changes.

## License

This project is distributed under the MIT License.

See the `LICENSE` file for details.

---

\<p align="center">
&#x20; \<strong>VaultLog 3.0\</strong>
&#x20; \<br>
&#x20; Preserve what matters. Organize your life.
\</p>

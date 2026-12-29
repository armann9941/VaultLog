# VaultLog 3.0 — Personal Life Archive

<p align="center">
  <strong>Your life. Your memories. Your archive.</strong>
</p>

<p align="center">
  A private, offline-first personal archive to organize, preserve, and rediscover the important parts of your life.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-3.0-blue?style=for-the-badge" alt="Version 3.0">
  <img src="https://img.shields.io/badge/Platform-Web-brightgreen?style=for-the-badge" alt="Platform: Web">
  <img src="https://img.shields.io/badge/Storage-IndexedDB-orange?style=for-the-badge" alt="Storage: IndexedDB">
  <img src="https://img.shields.io/badge/License-MIT-lightgrey?style=for-the-badge" alt="License: MIT">
</p>

---

## Overview

**VaultLog** is a client-side personal life archive designed to help you store, organize, and manage the important parts of your life in one place.

Instead of scattering memories, personal records, notes, and important information across different applications, VaultLog brings everything together in a structured and searchable digital archive.

Built using modern web technologies, VaultLog runs directly in your browser without requiring a traditional backend server.

Version 3.0 introduces a modular project architecture, an improved local storage system, private vault functionality, and an offline-ready Progressive Web App (PWA) experience.

## Features

### Personal Archive
- Organize personal information into dedicated categories.
- Create, edit, and manage archive entries.
- Attach cover images to entries.
- Discover and revisit information through organized views.
- Navigate your archive using saved views and application navigation.

### Data Management
- Persistent browser storage using IndexedDB.
- Application state snapshots.
- Data export and backup support.
- Migration support for application updates.
- No mandatory account registration or backend database.

### Privacy & Security
- Client-side application architecture.
- Private vault functionality.
- Password-based encryption using the Web Crypto API.
- PBKDF2-based key derivation.
- AES-GCM authenticated encryption.
- Archive data stays in your browser unless you explicitly export or share it.

### User Experience
- Command palette with `Ctrl + K` / `Cmd + K`.
- Responsive interface.
- Interactive archive views and detail drawers.
- Toast notifications.
- Offline support through a service worker.
- Installable Progressive Web App experience.

## Screenshots

<!-- Add application screenshots here -->

<p align="center">
  <em>Screenshots coming soon.</em>
</p>

## Technology Stack

| Technology | Purpose |
|:--|:--|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Application logic and functionality |
| IndexedDB | Local persistent data storage |
| Web Crypto API | Encryption and private vault |
| Service Workers | Offline functionality |
| Web App Manifest | PWA installation |
| Tailwind CSS | Utility-based styling |
| Lucide | Icons |
| Chart.js | Data visualization |
| Google Fonts | Typography |

## Project Structure

VaultLog 3.0 follows a modular architecture that separates application functionality into individual JavaScript and CSS files, making the project easier to maintain, debug, and extend.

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

The JavaScript files are currently organized as numbered classic scripts and loaded sequentially.

Some modules depend on functions, variables, and application state defined by earlier scripts.

**Important:** Preserve the existing script loading order when modifying `index.html` or adding new modules to avoid breaking application functionality.

## Getting Started

### Requirements

- A modern web browser (Chrome, Edge, Firefox, or Safari).
- Python or another local HTTP server.
- Internet connection for externally hosted libraries and fonts.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/vaultlog.git
```

### 2. Navigate to the Project Directory

```bash
cd vaultlog
```

### 3. Start a Local Server

Using Python:

```bash
python -m http.server 8000
```

### 4. Open VaultLog

Visit the following address in your browser:

```text
http://localhost:8000
```

**Why use a local server?**

VaultLog uses browser storage and service workers. Running the application through a local HTTP server instead of directly opening `index.html` using `file://` ensures that these browser features work correctly.

## Deployment with GitHub Pages

VaultLog can be hosted for free using GitHub Pages.

### Deployment Steps

1. Create a new GitHub repository named `vaultlog`.
2. Upload all project files and folders to the repository root.
3. Open your repository's **Settings**.
4. Navigate to **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` directory.
7. Click **Save**.

Once deployment is complete, your application will be accessible at:

```text
https://YOUR_USERNAME.github.io/vaultlog/
```

## Data Storage & Privacy

VaultLog uses **IndexedDB**, a browser-native database, to store archive information locally.

This means:

- Your archive data is stored in the browser on your device.
- Saved records normally persist between browser sessions.
- GitHub Pages hosts the application files, not your personal archive data.
- Different browsers and devices do not automatically share the same archive.
- Clearing browser data may permanently remove locally stored information.

### Backup Recommendations

Regularly export your archive and keep backups in a secure location.

**Never commit personal archive exports, passwords, encryption keys, or other sensitive information to a public GitHub repository.**

### Cloud Storage

Cloud synchronization is not currently included in the basic client-side architecture.

The application can be extended in the future with optional cloud storage integrations, including Google Drive and other storage providers.

## External Dependencies

VaultLog currently loads some third-party resources through external CDNs:

- Tailwind CSS
- Lucide
- Chart.js
- Google Fonts

An internet connection is required to load these resources unless they are bundled locally or successfully cached by the service worker.

## Development Guidelines

When modifying or extending VaultLog:

1. Preserve the existing JavaScript loading order.
2. Keep application functionality organized into appropriate modules.
3. Avoid duplicating shared functions and application logic.
4. Maintain compatibility with existing IndexedDB data.
5. Test storage operations when modifying database structures.
6. Verify private vault encryption and decryption functionality.
7. Test service worker updates and offline behavior.
8. Keep personal information and private exports out of version control.

## Contributing

Suggestions, improvements, and bug reports are welcome.

If you would like to contribute:

1. Fork this repository.
2. Create a feature branch.
3. Make your changes.
4. Test the application locally.
5. Submit a pull request describing your changes.

## License

This project is distributed under the MIT License.

See the `LICENSE` file for complete license information.

---

<p align="center">
  <strong>VaultLog 3.0</strong>
  <br>
  Preserve what matters. Organize your life.
</p>

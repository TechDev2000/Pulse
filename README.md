# Pulse TV

Live 1080p IPTV streaming website and direct Android APK download portal for **Amazon FireStick**, **Android TV / Google TV**, **Roku**, and **Android 7.0+ phones and tablets**.

Built as a pure static **3-file GitHub Pages site** (`index.html`, `style.css`, `script.js`)—no build step or server required.

## Core Files

```text
.
├── index.html   # Semantic HTML5 markup & metadata
├── style.css    # Complete responsive dark studio stylesheet
├── script.js    # Live Pastefy APK API integration & interactive tabs
└── assets/      # App icon, mobile screenshot & hardware imagery
```

## Features

- **Live APK Metadata Feed**: Fetches the latest version number, build code, file size (`MB`), package ID, release notes, and direct `.apk` download link live from `https://pastefy.app/3fFbHseT/raw`.
- **Direct APK Download**: Single-click direct download of the latest Android installer package (`Pulse.v.1.2.apk`) with URL copy support.
- **Supported Devices Matrix**: Interactive compatibility showcase for Amazon FireStick, Android TV, Roku Companion Cast, and Android 7.0+ phones and tablets.
- **Setup & Sign-In Instructions**: Guides users through installation and signing in with **Google (Gmail)** or **email and password**.
- **Responsive Across All Screens**: Optimized for 320px phones, tablets, desktops, and smart TV browsers.

## Hosting on GitHub Pages

1. Upload `index.html`, `style.css`, `script.js`, and the `assets/` folder to your GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch** (`main` / `/(root)`) or **GitHub Actions** (using `.github/workflows/deploy.yml`).
4. Your site will go live immediately with zero build configuration.

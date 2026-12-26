<div align="center">

<img src="docs/assets/hero.svg" alt="Saudi Residency Program Guide v2.2" width="100%" />


# Saudi Residency Program Guide & Executive Portal

**Mobile-first TR / AR / EN interactive guide for the Saudi Residency Program, paired with a real-time executive decision & review portal.**

[![Live Demo](https://img.shields.io/badge/Live_App-GitHub_Pages-0b3b2e?style=for-the-badge&logo=githubpages&logoColor=white)](https://hafizbasem.github.io/saudi-residency-program/)
[![Deploy Pages](https://github.com/hafizbasem/saudi-residency-program/actions/workflows/deploy.yml/badge.svg)](https://github.com/hafizbasem/saudi-residency-program/actions/workflows/deploy.yml)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-SPA-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

</div>

---

## Overview

**Saudi Residency Program** is a multi-language Progressive Web Application (PWA) designed for clarity on mobile and desktop screens. It combines a public-facing **TR / AR / EN** program eligibility & timeline explorer with optional **Cloud Firestore** real-time portals (`boss.html` & `admin.html`) for executive review and decision logging.

### Key Capabilities

| Capability | Description |
| :--- | :--- |
| **Trilingual UI (`TR` / `AR` / `EN`)** | Instant language and RTL/LTR direction switching (`Türkçe`, `العربية`, `English`) |
| **Interactive Eligibility Finder** | Step-by-step pathway selector covering age brackets, investment routes, and family sponsorship |
| **Timeline, Costs & Preparation Checklist** | Scroll-driven reading progress bar, transparent cost breakdown, and interactive preparation tracking |
| **PWA & Offline Support** | Installable on iOS & Android (`manifest.webmanifest`) with version-hashed Service Worker caching |
| **Executive Decision Sync (Optional)** | Dedicated `boss.html` and `admin.html` entry points backed by strict Firestore Security Rules |

---

## Architecture

```mermaid
flowchart LR
    U["Mobile / Desktop Browser"] --> PWA["React 19 + Vite PWA<br/>(index.html)"]
    U --> BOSS["Executive Portal<br/>(boss.html)"]
    U --> ADM["Admin Console<br/>(admin.html)"]
    PWA --> SW["Service Worker<br/>Offline Cache"]
    BOSS --> FS["Cloud Firestore<br/>(Optional Real-Time Sync)"]
    ADM --> FS
```

---

## Quick Start

### Prerequisites
- **Node.js 22+** and **npm**

### Local Development
```bash
git clone https://github.com/hafizbasem/saudi-residency-program.git
cd saudi-residency-program
npm ci
npm run dev
```

### Production Build & Lint
```bash
npm run lint
npm run build
npm run preview
```

---

## Project Structure

```text
saudi-residency-program/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/                        # PWA manifest, icons & Service Worker
├── src/
│   ├── App.jsx                    # Main trilingual guide application
│   ├── data/programContent.js     # Structured TR / AR / EN content & strings
│   └── ...                        # Executive & admin portal views
├── index.html                     # Public guide entry point
├── boss.html                      # Executive decision portal entry
├── admin.html                     # Administration entry
├── firestore.rules                # Strict Cloud Firestore security rules
└── vite.config.js                 # Multi-page Vite + SW version hash config
```

---

## Deployment

Every push to `main` automatically runs `npm ci && npm run build` and deploys `./dist` to **GitHub Pages** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

- **Live URL:** https://hafizbasem.github.io/saudi-residency-program/

---

## Contributing & Security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.
- Report security concerns privately via [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).

# E‑Signature Frontend

A React + TypeScript frontend for an e‑signature platform. It provides authentication, document preview/signing flows, multi‑client management, real‑time updates via WebSockets, and internationalization with RTL support.

## Tech Stack
- React 19, TypeScript
- Redux Toolkit (state management)
- React Router
- Tailwind CSS (+ RTL plugin)
- i18next (i18n with browser language detection)
- Axios (API), Socket.io client (real‑time)
- Create React App build tooling with custom webpack adjustments

## Requirements
- Node.js 20.x
- npm 10+

## Getting Started
1. Install dependencies:
   - npm ci
2. Configure environment variables (create a .env file in the project root):
   - REACT_APP_BE_BASE_URL=https://your-api.example.com
   - REACT_APP_WS_BASE_URL=wss://your-realtime.example.com
3. Start the development server:
   - npm start
4. Open http://localhost:3000

Notes:
- The app remembers selected language in localStorage under key language and switches document direction (LTR/RTL) accordingly.
- A postinstall script copies pdf.worker.min.mjs into public/pdf.worker.min.js for PDF rendering.

## Available Scripts
- npm start — Run the app in development mode on port 3000
- npm run build — Build production assets into build/
- npm test — Run tests (if present)
- npm run eject — Eject CRA (irreversible)

## Environment Variables
These are read at build time by CRA (must be prefixed with REACT_APP_):
- REACT_APP_BE_BASE_URL — Base URL for backend API
- REACT_APP_WS_BASE_URL — Base WebSocket URL for realtime features

Set them in your CI/CD (e.g., GitHub Actions secrets) or a local .env file.

## Project Structure (high‑level)
- src/
  - App.tsx — App root, Router, Axios interceptor, i18n init
  - index.tsx — Entry point
  - routes/ — Route configuration and controller
  - components/ — UI components (molecules, organisms, etc.)
  - config/ — Axios, PDF, i18n config
  - store/ — Redux store and slices/services
  - styles/ — Tailwind and app styles
- public/ — Static assets; pdf.worker.min.js is placed here by postinstall

## Styling
- Tailwind CSS configured in tailwind.config.js with custom colors, fonts, breakpoints, and RTL plugin.

## Deployment
### GitHub Actions → S3
This repository includes a workflow at .github/workflows/deploy.yml that:
1. Installs dependencies with npm ci
2. Builds the app with environment variables:
   - REACT_APP_BE_BASE_URL
   - REACT_APP_WS_BASE_URL
3. Syncs build/ to an S3 bucket

Required GitHub Secrets:
- S3_BUCKET_NAME — Target S3 bucket name
- AWS_ACCESS_KEY_ID — IAM user access key
- AWS_SECRET_ACCESS_KEY — IAM user secret key
- AWS_REGION — e.g., us-east-1
- REACT_APP_BE_BASE_URL — API base URL for the build
- REACT_APP_WS_BASE_URL — WebSocket base URL for the build

Trigger: workflow_dispatch (manual run from GitHub Actions tab).


## License
Private/internal project (no open-source license specified). Update this section if licensing changes.

## Acknowledgements
Bootstrapped with Create React App, with additional configuration for Tailwind, RTL, and PDF rendering.

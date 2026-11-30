# Invoice Studio

**Current version: 1.0.1 — Updated release**

A lightweight, responsive invoice generator for the web and Windows. It runs in the user's browser or desktop app: no account, backend, or database is required.

## Links

- **Live website:** https://mdmominul-islam.github.io/invoice-studio/
- **GitHub repository:** https://github.com/mdmominul-islam/invoice-studio
- **Latest Windows installer and release notes:** https://github.com/mdmominul-islam/invoice-studio/releases/latest
- **All releases:** https://github.com/mdmominul-islam/invoice-studio/releases

## What's updated in v1.0.1

- Added installable PWA icons in 192px and 512px sizes
- Refreshed the offline service-worker cache so updated app assets are picked up
- Added a visible version label in the website header
- Included PWA icon assets in the Windows desktop package
- Updated the Windows installer version and automated release naming

## Features

- Responsive invoice editor for desktop, tablet, and mobile
- Live A4 invoice preview
- Business and client contact details
- Invoice number, issue date, and due date
- Add and remove invoice line items
- Automatic subtotal, percentage discount, tax/VAT, amount paid, and balance due
- Currency selection: BDT, USD, SAR, EUR, GBP, INR, AED, and CAD
- Browser print dialog with **Save as PDF**
- Installable PWA app shell with offline caching after the first successful visit
- Windows x64 desktop installer built by GitHub Actions
- No login or server-side invoice storage

## Use online

Open the live website in a modern browser. Enter the business and client details, add line items, check the live preview, then choose **Download / Print PDF** and select **Save as PDF** in the print dialog.

## Install as a web app

- **Microsoft Edge:** open the website, then use **Settings and more → Apps → Install this site as an app**.
- **Google Chrome desktop:** use the install icon in the address bar, or **Save and share → Install page as app**.
- **Android Chrome:** open the website and choose **Install app** or **Add to Home screen**.

Open the site online once before relying on offline access.

## Download the Windows installer

Open the [latest GitHub Release](https://github.com/mdmominul-islam/invoice-studio/releases/latest) and download the Windows x64 `.exe` installer. Run it on Windows 10 or Windows 11 (64-bit). It creates Start Menu and desktop shortcuts.

## Build locally on Windows

1. Install Node.js 22 or newer.
2. Open a terminal in the project folder.
3. Run:

```bash
npm install
npm start
npm run dist:win
```

The Windows installer is created in the `dist` directory.

## Deployment and future updates

- The `.github/workflows/pages.yml` workflow deploys the website to GitHub Pages whenever code is pushed to `main`.
- The `.github/workflows/build-windows.yml` workflow builds a versioned Windows installer and uploads it as a workflow artifact.
- A push to `main` publishes or updates the matching versioned GitHub Release using the version in `package.json` (for example, `v1.0.1`).
- To publish a new release, update the `version` field in `package.json` and push the changes to `main`. GitHub Actions builds the installer and updates the corresponding release.
- Website updates are deployed automatically from `main`.

## Privacy and current limitations

Invoice information is processed in the open browser or desktop-app window. There is no Invoice Studio server or database receiving invoice contents. The current version does **not** save invoice history or automatically retain a draft after the page is refreshed or closed. Use a trusted, private device for confidential invoices.

The current release provides one invoice layout. Logo upload, QR-code upload, multiple templates, customer/invoice history, cloud sync, and automatic email delivery are not implemented yet. PDF output uses the browser or desktop print dialog.

## License

MIT. See [LICENSE](LICENSE).

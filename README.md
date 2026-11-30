# Invoice Studio

A lightweight, responsive invoice generator for the web and Windows. It runs entirely in the user's browser or desktop app: no account, backend, or database is required.

## Live website

https://mdmominul-islam.github.io/invoice-studio/

## Current features

- Responsive invoice editor for desktop, tablet, and mobile
- Live A4 invoice preview
- Business and client contact details
- Invoice number, issue date, and due date
- Add and remove invoice line items
- Automatic subtotal, percentage discount, tax/VAT, amount paid, and balance due
- Currency selection: BDT, USD, SAR, EUR, GBP, INR, AED, and CAD
- Browser print dialog with **Save as PDF**
- Installable PWA app shell with basic offline caching after the first successful visit
- Windows x64 desktop installer built by GitHub Actions
- No login or server-side invoice storage

## Use online

Open the live website above in a modern browser. Enter the business and client details, add line items, check the live preview, then choose **Download / Print PDF** and select **Save as PDF** in the print dialog.

## Install as a web app

- **Microsoft Edge:** open the website, then use **Settings and more → Apps → Install this site as an app**.
- **Google Chrome desktop:** use the install icon in the address bar, or **Save and share → Install page as app**.
- **Android Chrome:** open the website and choose **Install app** or **Add to Home screen**.

The service worker caches the basic app shell after a successful online visit. The app should be opened online once before relying on offline access.

## Download the Windows installer

Open **Releases** and download the latest `.exe` installer:

https://github.com/mdmominul-islam/invoice-studio/releases

Run the installer on Windows 10 or Windows 11 (64-bit). It creates Start Menu and desktop shortcuts.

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

- The `.github/workflows/pages.yml` workflow deploys the root website to GitHub Pages whenever code is pushed to `main`.
- The `.github/workflows/build-windows.yml` workflow builds the Windows installer and uploads it as a workflow artifact.
- A successful main-branch build also publishes the installer to the GitHub Release `v1.0.0`.
- To update the website, commit and push changes to `main`. GitHub Actions will deploy the new version automatically.

## Privacy and limitations

Invoice information is processed in the open browser or desktop-app window. There is no Invoice Studio server or database receiving invoice contents. The current version does **not** save invoice history or automatically retain a draft after the page is refreshed or closed. Use a trusted, private device for confidential invoices.

The current release provides one invoice layout. Logo upload, QR-code upload, multiple templates, customer/invoice history, cloud sync, and automatic email delivery are not implemented yet. PDF output uses the browser or desktop print dialog.

## License

MIT. See [LICENSE](LICENSE).

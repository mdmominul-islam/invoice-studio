# Invoice Studio

**Current version: 1.0.2 — Business Logo Update**

A responsive invoice generator for the web and Windows. Add your own business logo, preview the invoice live, and print or save it as PDF. No account or backend is required.

## Links

- **Live website:** https://mdmominul-islam.github.io/invoice-studio/
- **GitHub repository:** https://github.com/mdmominul-islam/invoice-studio
- **Latest Windows installer:** https://github.com/mdmominul-islam/invoice-studio/releases/latest
- **All versions:** https://github.com/mdmominul-islam/invoice-studio/releases

## What's new in v1.0.2

- Upload your own business logo (PNG, JPG, or WebP; up to 1.5 MB)
- See the logo in the live invoice preview and in printed/PDF invoices
- Change or remove the logo at any time
- Keep the selected logo in the current browser or desktop app using local storage
- Refresh the PWA cache for the new version
- Replace the Windows app icons with valid PNG/ICO assets

## Features

- Responsive invoice editor for desktop, tablet, and mobile
- Live A4 invoice preview
- Business logo upload, preview, change, and remove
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

Open the live website in a modern browser. Enter business and client details, choose your business logo, add line items, review the live preview, then select **Download / Print PDF** and choose **Save as PDF** in the print dialog.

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
- A push to `main` publishes or updates the matching versioned GitHub Release using the version in `package.json`.
- To publish a new release, update the `version` field in `package.json` and push the changes to `main`. Website updates deploy automatically.

## Privacy and limitations

The business logo is saved in the current browser or desktop app's local storage. Invoice data and logo are not uploaded to an Invoice Studio server. A different browser or device has its own local logo. On a shared device, remove or change the logo when switching businesses.

The current version does **not** save invoice history or automatically retain invoice drafts after the page is refreshed or closed. It currently provides one invoice layout. Multiple templates, customer/invoice history, cloud sync, and automatic email delivery are not implemented yet. PDF output uses the browser or desktop print dialog.

## License

MIT. See [LICENSE](LICENSE).

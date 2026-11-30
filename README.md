# Invoice Studio

**Current version: 1.1.0 — Professional Templates & Branding**

A responsive invoice generator for the web and Windows. Choose from six invoice layouts, add your business logo and payment QR code, format terms and notes, preview changes live, and print or save an A4 invoice as PDF. No account or backend is required.

## Links

- Live website: https://mdmominul-islam.github.io/invoice-studio/
- GitHub repository: https://github.com/mdmominul-islam/invoice-studio
- Latest Windows installer: https://github.com/mdmominul-islam/invoice-studio/releases/latest
- All versions: https://github.com/mdmominul-islam/invoice-studio/releases

## What's new in v1.1.0

- Six selectable invoice templates: Classic Split, Minimal, Executive Band, Editorial, Side Rail, and Structured Grid.
- Upload a business logo (PNG, JPG, WebP, or sanitized SVG; up to 2 MB).
- Upload a payment QR code (PNG, JPG, WebP, or sanitized SVG; up to 2 MB).
- Add a signature name and footer note.
- Rich-text terms editor with bold, italic, underline, bullet list, numbered list, and text sizing.
- Business logo and QR code appear in the live preview and printed/PDF invoices.
- Local image storage for the current browser or desktop app.
- Updated PWA cache and app metadata.

## Features

- Responsive invoice editor for desktop, tablet, and mobile.
- Six visual invoice templates with different layouts and typography.
- Live A4 invoice preview.
- Business and client contact details.
- Invoice number, issue date, and due date.
- Add and remove invoice line items.
- Automatic subtotal, percentage discount, tax/VAT, amount paid, and balance due.
- Currency selection: BDT, USD, SAR, INR, AED, EUR, GBP, CAD, AUD, PKR, and JPY.
- Payment method, payment instructions, and payment QR image.
- Rich terms and notes formatting.
- Signature name and footer note.
- Browser print dialog with Save as PDF.
- Installable PWA app shell with offline caching after the first successful visit.
- Windows x64 desktop installer built by GitHub Actions.
- No login or server-side invoice storage.

## Use online

Open the live website in a modern browser. Enter business and client details, select a template, add line items and any logo/QR image, review the live preview, then select Download / Print PDF and choose Save as PDF in the print dialog.

## Install as a web app

- Microsoft Edge: open the website, then use Settings and more → Apps → Install this site as an app.
- Google Chrome desktop: use the install icon in the address bar, or Save and share → Install page as app.
- Android Chrome: open the website and choose Install app or Add to Home screen.

Open the site online once before relying on offline access.

## Download the Windows installer

Open the latest GitHub Release and download the Windows x64 EXE installer. Run it on Windows 10 or Windows 11 (64-bit). It creates Start Menu and desktop shortcuts.

## Build locally on Windows

1. Install Node.js 22 or newer.
2. Open a terminal in the project folder.
3. Run npm install, npm start, and npm run dist:win.
4. The Windows installer is created in the dist directory.

## Deployment and future updates

- The .github/workflows/pages.yml workflow deploys the website to GitHub Pages whenever code is pushed to main.
- The .github/workflows/build-windows.yml workflow builds a versioned Windows installer and publishes it as a GitHub Release.
- A push to main publishes or updates the matching versioned GitHub Release using the version in package.json.
- To publish a new release, update the version field in package.json and push the changes to main. Website updates deploy automatically.

## Privacy and limitations

Business logo and payment QR images are saved in the current browser or desktop app's local storage. Invoice data and images are not uploaded to an Invoice Studio server. A different browser or device has its own local images. On a shared device, remove or change business images when switching businesses.

The current version does not provide cloud sync, multi-user access, automatic email delivery, or an invoice-history database. PDF output uses the browser or desktop print dialog. The signature feature displays a typed authorized name, not a drawn digital signature.

## License

MIT. See LICENSE.

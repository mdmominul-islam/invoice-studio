# Invoice Studio

> **LATEST / CURRENT VERSION: v1.2.0 — ADVANCED INVOICE EDITION**  
> The newest source code is always on the `main` branch. Older releases are preserved as history.

[![LATEST SOURCE](https://img.shields.io/badge/SOURCE-main%20%7C%20LATEST-success?style=for-the-badge)](https://github.com/mdmominul-islam/invoice-studio/tree/main)
[![CURRENT RELEASE](https://img.shields.io/badge/RELEASE-v1.2.0-blue?style=for-the-badge)](https://github.com/mdmominul-islam/invoice-studio/releases/tag/v1.2.0)
[![LIVE WEBSITE](https://img.shields.io/badge/WEBSITE-LIVE-brightgreen?style=for-the-badge)](https://mdmominul-islam.github.io/invoice-studio/)

Invoice Studio is a responsive invoice generator for web browsers and Windows. It features a split-screen editor and live A4 preview, six invoice layouts, custom template colours, business and client tax details, payment information, logo and QR uploads, rich terms and PDF printing.

## Quick links

| Need | Link |
|---|---|
| **Latest source code** | [main branch](https://github.com/mdmominul-islam/invoice-studio/tree/main) |
| **Live website** | [Open Invoice Studio](https://mdmominul-islam.github.io/invoice-studio/) |
| **Latest Windows installer** | [GitHub Releases — latest](https://github.com/mdmominul-islam/invoice-studio/releases/latest) |
| **Current release v1.2.0** | [Release notes and installer](https://github.com/mdmominul-islam/invoice-studio/releases/tag/v1.2.0) |
| **Version history** | [All releases](https://github.com/mdmominul-islam/invoice-studio/releases) |
| **Build / deployment status** | [GitHub Actions](https://github.com/mdmominul-islam/invoice-studio/actions) |

## What's new in v1.2.0

- New split-screen workspace: invoice form on the left and a live A4 portrait preview on the right.
- Redesigned numbered sections for templates, business details, billing, items and tax, payment details, and terms.
- Six selectable templates retained from v1.1.0.
- Custom accent colour and header/dark colour controls, with a reset option.
- Invoice number generator.
- Business contact person and optional GSTIN fields.
- Client GSTIN and place-of-supply fields.
- Tax type options: no tax, GST/VAT, CGST + SGST, and IGST.
- Invoice status options: automatic, unpaid, partially paid, and paid.
- Bank name, account holder, account number, IFSC/routing code, UPI ID, payment link, and payment instructions.
- Existing business logo and payment QR image uploads retained.
- Existing rich-text terms, signature, footer, live preview, currency selection, and A4 print-to-PDF retained.
- Updated PWA metadata and offline cache version.

## Features

- Responsive editor for desktop, tablet, and mobile.
- Six invoice templates: Classic Split, Minimal, Executive Band, Editorial, Side Rail, Structured Grid.
- Live A4 portrait invoice preview.
- Business and client details, contact person, invoice dates and generated invoice number.
- Optional GSTIN and place of supply fields.
- Multiple line items with automatic subtotal.
- Percentage discount and tax calculation.
- Tax modes: No tax, GST/VAT, CGST + SGST, and IGST.
- Amount paid, balance due, and invoice payment status.
- Currency selection: BDT, USD, SAR, INR, AED, EUR, GBP, CAD, AUD, PKR, and JPY.
- Business logo and payment QR upload (PNG, JPG, WebP, or sanitized SVG; up to 2 MB).
- Payment details: bank, account holder, account number, IFSC/routing code, UPI ID, payment link and instructions.
- Rich-text terms and notes formatting.
- Typed signature name and footer note.
- Print dialog with A4 PDF output.
- Installable PWA app shell with offline caching after first successful visit.
- Windows x64 desktop installer built by GitHub Actions.
- No login or backend required.

## Use online

Open the [live website](https://mdmominul-islam.github.io/invoice-studio/). Enter business and client information, choose a template and colours, add line items and tax details, review the A4 preview, and choose **Download A4 PDF**. In the print dialog, select **Save as PDF**.

## Install as a web app

- Microsoft Edge: Settings and more → Apps → Install this site as an app.
- Google Chrome: install icon in the address bar, or Save and share → Install page as app.
- Android Chrome: Install app or Add to Home screen.

Open the website online once before relying on offline access.

## Windows installer

Open the [latest GitHub Release](https://github.com/mdmominul-islam/invoice-studio/releases/latest) and download the Windows x64 EXE. The installer supports Windows 10/11 64-bit and creates Start Menu and desktop shortcuts.

To build locally, install Node.js 22+, run `npm install`, `npm start`, then `npm run dist:win`. The installer is created in `dist`.

## Latest source and future updates

1. Open this repository and select the **Code** tab.
2. Select branch **main**.
3. Confirm `package.json` shows version `1.2.0`.
4. The Pages workflow deploys the website on pushes to `main`.
5. The Windows workflow builds a versioned installer and publishes it to the matching GitHub Release.

Do not use old release tags or ZIP snapshots when you need the latest code. Always use the `main` branch.

## Privacy and limitations

Invoice data and business images are processed locally in the current browser or Windows app. Logo and QR images are saved in local browser storage on that device; they are not uploaded to an Invoice Studio server. Separate devices and browsers do not automatically sync data. There is no cloud invoice history, multi-user access, or automatic email sending.

Tax labels and calculations are configurable estimates for invoice preparation. GST/VAT rules vary by jurisdiction; confirm the applicable tax treatment before issuing an official tax invoice. This app is not tax or accounting advice.

## Version history

See [CHANGELOG.md](./CHANGELOG.md) for changes in each version and [GitHub Releases](https://github.com/mdmominul-islam/invoice-studio/releases) for older installers.

## License

MIT. See [LICENSE](./LICENSE).

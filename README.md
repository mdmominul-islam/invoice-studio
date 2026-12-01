# Invoice Studio

> **LATEST / CURRENT VERSION: v1.3.1 — READABILITY UPDATE**  
> Latest source is maintained on the `main` branch.

[![LATEST SOURCE](https://img.shields.io/badge/SOURCE-main%20%7C%20LATEST-success?style=for-the-badge)](https://github.com/mdmominul-islam/invoice-studio/tree/main)
[![CURRENT RELEASE](https://img.shields.io/badge/RELEASE-v1.3.1-blue?style=for-the-badge)](https://github.com/mdmominul-islam/invoice-studio/releases/tag/v1.3.1)
[![LIVE WEBSITE](https://img.shields.io/badge/WEBSITE-LIVE-brightgreen?style=for-the-badge)](https://mdmominul-islam.github.io/invoice-studio/)

Invoice Studio is a responsive invoice generator for browsers and Windows, with six templates, a live A4 preview, tax and discount calculations, Bangladesh and international payment options, and a more readable interface.

## Quick links

- [Latest source code — main](https://github.com/mdmominul-islam/invoice-studio/tree/main)
- [Live website](https://mdmominul-islam.github.io/invoice-studio/)
- [Latest Windows installer](https://github.com/mdmominul-islam/invoice-studio/releases/latest)
- [Release v1.3.1](https://github.com/mdmominul-islam/invoice-studio/releases/tag/v1.3.1)
- [GitHub Actions](https://github.com/mdmominul-islam/invoice-studio/actions)

## What's new in v1.3.1

- Increased font sizes and line spacing across the application interface, forms, labels, buttons, payment editor, and helper text.
- Improved readability of the live A4 invoice preview and printed / PDF invoice typography.
- Kept the existing layouts, colours, responsive behaviour, and payment functionality.
- Fixed an obsolete payment-preview JavaScript reference that could interrupt live invoice updates.
- Updated the service-worker cache so browsers fetch the new interface.

## Payment features (v1.3.0)

- Separate Bangladesh and International payment accordion sections.
- Bangladesh MFS options: bKash, Nagad, Rocket, Upay, and custom MFS.
- MFS account types: Personal, Merchant, and Custom.
- Bangladesh bank transfer fields including branch and routing number.
- International bank transfer fields including SWIFT/BIC and optional IBAN.
- Website / e-commerce checkout links, payment gateway URLs, card payment links, and configurable Pay Now text.
- Multiple payment methods with edit, delete, reorder, and default selection.
- Individual QR image upload for each payment method.
- Payment details, QR codes and clickable checkout links in the invoice preview and A4 PDF.

## Existing features

- Six invoice templates, custom accent/header colours, business logo upload, business and client details.
- Multiple line items, discount, tax calculations, payment status and multiple currencies.
- Rich-text terms, typed signature, footer note, live A4 preview and print-to-PDF.
- Responsive web app and Windows x64 desktop installer.

## Payment link and security notes

Payment URLs are ordinary external links. The invoice does not process card payments, initiate bank transfers, or verify payment status. Only use checkout URLs from a payment provider or website you trust. Invoice data and QR images remain in local browser / desktop storage; they are not sent to an Invoice Studio server.

## Use online

Open the [live website](https://mdmominul-islam.github.io/invoice-studio/), enter invoice details, add payment methods, attach individual QR codes if needed, and choose Download A4 PDF.

## Windows

Download the Windows x64 installer from [GitHub Releases](https://github.com/mdmominul-islam/invoice-studio/releases/latest). For local builds, install Node.js 22+, then run `npm install`, `npm start`, and `npm run dist:win`.

## Latest code

Use the `main` branch for current source. Old release tags are retained as version history. GitHub Actions deploys Pages and builds the Windows installer on pushes to `main`.

## Privacy and limitations

Invoice details and uploaded images are stored locally in the current browser or desktop app. They are not synced between devices or uploaded to an Invoice Studio backend. The app does not connect to bKash, Nagad, banks, Stripe, PayPal or other providers to collect or verify payments.

## License

MIT. See [LICENSE](./LICENSE).

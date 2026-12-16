# AbazTools

Responsive online tools platform. Built as a static HTML/CSS/JavaScript site and deployed directly to GitHub Pages.

## Tools
- Calculator with safe arithmetic parser
- Text analyzer and case converter
- JSON formatter/minifier
- Base64 encoder/decoder
- URL encoder/decoder
- Unit converter (length, weight, temperature, digital storage)
- HEX/RGB/HSL color converter
- Browser-side password generator
- Browser-side image compressor
- QR code generator (uses an external QR image service)

## Deployment
GitHub Actions publishes the repository root to GitHub Pages on pushes to `main`.

## Before monetization
Replace the placeholder contact email and publish accurate operator/contact details. Review privacy and terms pages. Do not add ad scripts until the required disclosures and consent setup are ready. Ad network approval and revenue are not guaranteed.

## Separate portals
- User portal: `index.html` — public tools, account profile, favorites, and personal activity.
- Admin portal: `admin.html` — administrator-only dashboard. Access is checked against the authenticated user profile role (`profiles.role = admin`) and database access must also be enforced by Supabase RLS policies.
- The user portal does not render or load the admin dashboard. Administrators can open the admin portal after signing in from the user portal.

## AI Video Clipper
- Open `video-clipper.html` from the user tools catalog.
- Accepts a locally selected video file and exports multiple separate MP4 clips, with optional ZIP download.
- YouTube URLs are reference-only; the tool does not download YouTube streams or bypass platform restrictions. Users must provide a video they own or are authorized to edit.
- Processing uses FFmpeg WebAssembly in the browser; video files are not uploaded to the AbazTools server.


## Daily Tools expansion
- Added a standalone Daily Tools workspace with percentage, fuel cost, bill splitting, date/age, loan estimate, notes, shopping list, and Pomodoro timer utilities.
- Daily Tools data (notes and shopping list) is stored locally in the visitor's browser.
- FFmpeg Video Clipper now converts the FFmpeg class worker script to a Blob URL before creating the worker, avoiding direct cross-origin Worker construction on GitHub Pages.


## Pencatat Keuangan
- Browser-local finance tracker for income, expenses, monthly summaries, spending budgets, transaction filtering, deletion, and CSV export.
- Transactions and budgets stay in localStorage on the visitor's device and are not uploaded or synced to Supabase.


## PDF Tools
- Added in-browser PDF merge, page-range extraction, image-to-PDF conversion, and page rotation.
- Processing uses pdf-lib loaded from jsDelivr; files are processed locally and are not uploaded to AbazTools.
- The PDF library requires an internet connection unless the CDN resource is already cached by the browser.


## Image Tools
- Added browser-local image compression, resizing, and conversion between JPEG, PNG, and WebP.
- Supports output dimensions, aspect-ratio preservation, quality control for lossy formats, before/after size comparison, and downloadable results.
- Images are processed on the user's device using browser Canvas APIs; files are not uploaded. PNG output is lossless and does not use the quality setting.

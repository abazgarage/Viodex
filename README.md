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

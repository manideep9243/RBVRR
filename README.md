# RBVRR Karimnagar Elections

Static bilingual website. Telugu is the initial language. No build step or backend.

## Preview
Run `python -m http.server 8000` in this directory and open http://localhost:8000. Do not double-click HTML files because browser security may block JSON fetches.

## Publish
Deploy this directory as the static site root on Vercel, Netlify or GitHub Pages. No build command; output directory is the site root.

## Photos and contacts
Put the approved original portrait at `assets/raja-bahadur.jpg` and the 23 original candidate photos in `assets/candidates/candidate-01.jpg` through `candidate-23.jpg`. Missing files use a neutral silhouette. Add actual phone numbers as strings in `data/candidates.json`; blank numbers are not clickable. English names are provisional; edit both language fields as needed. Telugu honorifics follow the supplied detailed list, English names use the supplied unprefixed spellings.

## Voters
`data/voters.json` contains authorized records with string values in `serialNo`, `idNo`, `memberName`, `relationName`, `address`, and `cellNo`. Preserve source values, including leading zeros. Search uses normalized case-insensitive partial matching across the six fields. Nothing is displayed before a query. Each matching row has an individual print action; printing includes only that record and does not change the search. **Anyone can download the JSON directly. Do not publish private data or contact details without appropriate authorization.** Only the language preference is stored locally.

## Thermal receipt printing
Receipts use a 48 mm maximum content width for 58 mm roll paper. In the browser or operating-system print dialog, select the printer or manufacturer-supported print workflow, 58 mm roll paper with continuous/receipt length if available, portrait orientation, no margins, 100% scale, one copy, and disable browser headers and footers. The page cannot set the printer driver's paper size, remove browser-owned headers/footers, or communicate directly with Bluetooth printers; use the OS print service or the printer manufacturer's app when required. Verify feed length, centering, and Telugu glyph rendering on the target printer.

## Remaining content
Election date, venue, official instructions and contact information are unconfirmed. Replace the relevant entries in `data/translations.json` in both languages before publication. The historical portrait is not supplied and is intentionally a placeholder. Google Fonts is optional; the site uses fallback fonts if unavailable. No translation service is used.

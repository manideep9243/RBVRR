# RBVRR Karimnagar Elections

Static bilingual website. Telugu is the initial language. No build step or backend.

## Preview
Run `python -m http.server 8000` in this directory and open http://localhost:8000. Do not double-click HTML files because browser security may block JSON fetches.

## Publish
Deploy this directory as the static site root on Vercel, Netlify or GitHub Pages. No build command; output directory is the site root.

## Photos and contacts
Put the approved original portrait at `assets/raja-bahadur.jpg` and the 23 original candidate photos in `assets/candidates/candidate-01.jpg` through `candidate-23.jpg`. Missing files use a neutral silhouette. Add actual phone numbers as strings in `data/candidates.json`; blank numbers are not clickable. English names are provisional; edit both language fields as needed. Telugu honorifics follow the supplied detailed list, English names use the supplied unprefixed spellings.

## Voters
`data/voters.json` starts as an empty array. Each authorized record must be an object with keys `serial`, `memberId`, `memberName`, `relation`, `address`, `cell`. Store values as strings, including leading zeros. Map the original six columns to those keys without changing the values. No sample or invented personal data is included. Search uses normalized case-insensitive partial matching except member ID, which uses exact matching. Nothing is displayed before a query. **Anyone can download the JSON directly. Do not publish private data or contact details without appropriate authorization.** Only the language preference is stored locally.

## Remaining content
Election date, venue, official instructions and contact information are unconfirmed. Replace the relevant entries in `data/translations.json` in both languages before publication. The historical portrait is not supplied and is intentionally a placeholder. Google Fonts is optional; the site uses fallback fonts if unavailable. No translation service is used.

# Revival Centre International — Interactive Website

A responsive Next.js 14 website for Revival Centre International, using the supplied RCI leadership banner, wordmark and 20 church photographs.

## Run locally
1. Extract the ZIP.
2. Open the `RCI-Homepage-Complete` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

### If PowerShell blocks npm scripts
Run this once in the VS Code terminal:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```
Then run `npm install` and `npm run dev`.

## What's interactive
- Responsive desktop and mobile navigation with working section links.
- Clickable church-foundation links and ministry cards.
- Leadership banner link and leadership contact enquiry links.
- Click-to-enlarge photo gallery with previous/next controls and Escape-key close.
- Sermon links open a YouTube search for Revival Centre International.
- Events and visit buttons jump to service information.
- Contact links open phone, email, Facebook and map destinations.

## Main files
- `app/page.tsx` — homepage and interactive components.
- `app/globals.css` — responsive styling and interactions.
- `app/layout.tsx` — metadata and root layout.
- `public/images/` — supplied logo, leadership banner and church photographs.

## Before publishing
Please verify the displayed address, Sunday service time, phone number, email address and social-media destinations with church leadership. The Give links currently open a giving-enquiry email; no bank or payment details were supplied, so no payment gateway has been fabricated. Sermon links currently open a YouTube search rather than a specific channel/video URL.

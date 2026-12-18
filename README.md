Beauty & Barbells — Lash Studio Website
A one-page website for Beauty & Barbells, a lash and brow studio. Clients can browse the service menu, see recent work from Instagram, read the studio policies and book through Square.

Built with React 19 and Vite. The service menu and the gallery come from a Google Sheet, so the owner can update prices, photos and Instagram posts without touching any code.

Getting started
You need Node.js (version 20.19 or newer, which Vite 8 requires).

npm install      # once, to download dependencies
npm run dev      # start the dev server
Then open the address Vite prints (usually http://localhost:5173). Changes to the code show up in the browser straight away.

Command	What it does
npm run dev	Runs the site locally with hot reload
npm run build	Builds the finished site into dist/
npm run preview	Serves the built dist/ folder to check it
npm run lint	Checks the code with Oxlint
Page sections
The site is one scrolling page. Each section is its own component in src/components/:

Section	Component	What it shows
Nav bar	Navbar.jsx	Logo, links to each section, and a "book now" button
Home	Home.jsx	Hero image and intro
About	About.jsx	About the artist
Services	Services.jsx	A "lookbook" carousel of services, read from the Google Sheet
Gallery	Gallery.jsx	The latest 3 Instagram posts, read from the Google Sheet
Policies	Policies.jsx	Deposit, cancellation and other studio policies
Contact	Contact.jsx	Booking, text, email and Instagram links, and the footer
Small shared pieces:

BrowserBar.jsx: the decorative "browser window" bar used on the cards
InstagramEmbed.jsx: loads Instagram's embed script and shows one post
Updating content without code
The services and the gallery are read from a published Google Sheet (as CSV) each time the page loads. Edit the sheet, and the site updates on the next refresh.

Services tab
Read by src/useServicesFromSheet.jsx. One row per service, with these column headers:

Column	Example	Notes
index	1	Order in the carousel (lowest first)
name	Lash Extensions	Required: rows without a name are skipped
description	Full set, classic or hybrid	
price	$120	Shown as written
duration	2 hrs	Read in, not shown yet
image	Google Drive share link or URL	Drive links are converted automatically
Drive images must be shared as "Anyone with the link". If an image is missing or fails to load, a fallback picture (src/assets/oshi.webp) is shown instead.

Instagram posts tab
Read by src/useInstagramPostsFromSheet.jsx. The first 3 valid rows are shown.

Column	Example	Notes
index	1	Order in the gallery
url	https://www.instagram.com/p/ABC123/	A post (/p/) or reel (/reel/) link
caption	TRUE / FALSE	FALSE hides the caption
Changing the sheet
The sheet links are the SHEET_CSV_URL and POSTS_CSV_URL constants at the top of the two hook files. To use a different sheet, in Google Sheets go to File → Share → Publish to web, choose the tab and CSV, and paste the new link into the matching constant.

Other things you may want to change
Booking link: bookingUrl in src/constants/site.js. Every "book" button uses it.
Contact details and Instagram handle: src/components/Contact.jsx (the handle is also in Gallery.jsx).
Policies: the policies list at the top of src/components/Policies.jsx.
Images: src/assets/ (service photos in src/assets/services/). The tab icon is public/logo.webp.
Styles: src/index.css and src/App.css.
Project layout
lash-studio/
├── index.html              Page shell and tab title
├── public/                 Files served as-is (favicon)
├── src/
│   ├── main.jsx            Starts React
│   ├── App.jsx             Puts the sections in order
│   ├── components/         One file per page section
│   ├── constants/site.js   Booking link
│   ├── useServicesFromSheet.jsx
│   ├── useInstagramPostsFromSheet.jsx
│   ├── assets/             Images
│   ├── index.css, App.css  Styles
├── vite.config.js
└── .oxlintrc.json          Lint rules
Deploying
npm run build creates a static site in dist/. Upload that folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages and so on). There is no server or database: everything dynamic comes from the Google Sheet, Square and Instagram.


# Abhishek & Shubha – Wedding Website (Next.js)

An English wedding invitation site built with Next.js 16, React 19 and Framer Motion.

## Edit the details
Everything (names, dates, venues, invitation text, share message) is in **`src/content/wedding.ts`**.
Details the printed card doesn't give (parents' names, the bride's home town, venue addresses, photos) are left out and not shown. Add them in that file (see the comments there) and they appear automatically.
Also set `siteUrl` to your final address, and paste exact Google Maps links into `venues.*.mapsUrl`.
To show photos in the Bride & Groom section, put images in `public/` and set `photo: "/groom.jpg"` etc.

## Background music
Save your copy of the song as **`public/music/abhishek-shubha.mp3`** (or change `music.src` in `src/content/wedding.ts`).
It starts softly when a guest taps the envelope seal; the round music button at the bottom left pauses or plays it.
If the file is missing, the button is hidden. Keep the file small (a 128 kbps MP3 of 3–5 MB loads quickly on phones).

## Run locally
```
npm install
npm run dev        # http://localhost:3000
```

## Deploy
- **Vercel:** import the folder (or the Git repository) and deploy; no settings needed.
- **Any static host (Netlify, GitHub Pages, cPanel):** run `npm run build`, then upload the `out/` folder.

## Structure
```
src/content/wedding.ts   all wedding content
src/app/layout.tsx       fonts and SEO metadata
src/app/page.tsx         page sections and structured data
src/app/globals.css      design (colours at the top)
src/components/          Envelope, Nav, Hero, Countdown, GoldDust, Invitation,
                         Ceremonies, Venues, Family, Closing, Ornaments, Reveal
src/lib/links.ts         Google Maps and Google Calendar links
```

# South India Family Trip · 23–29 December 2026

A single-page, mobile-first trip site for our seven days down South India:

**Madurai → Rameswaram → Kanyakumari → Poovar / Thiruvananthapuram** — with Padmanabhapuram / Suchindram kept as an optional Day 5 detour

It is plain static HTML, CSS and JavaScript — no framework, no build step, no backend.
Everything you see on the page is rendered from a handful of files, so updating the plan
is just editing text.

---

## 1. Preview it

Either **double-click `index.html`** (works straight from the file system), or serve the folder:

```powershell
# from this folder
python -m http.server 8765
# then open http://localhost:8765/
```

> **Using the preview inside OpenCode?** That preview shows the page safely but blocks
> external hosts, so Google Fonts fall back to system fonts and YouTube *playback* is
> blocked (every photo and video poster is bundled locally, so those still show, and the
> "Watch on YouTube" links still work). To watch videos in place, serve the folder on
> `localhost` as shown above, open it in Chrome, or simply deploy it — the live site has
> no such limit.

What's on the page:

| Section | What it shows |
| --- | --- |
| Hero | Full-screen sunrise photo, trip title, live countdown to 23 Dec 2026 (IST) |
| Route | The four stops, nights in each, the drive between them (distance + time) |
| Day by day | All 7 days stacked in order, with a sticky Day 1–7 jump bar that follows you as you scroll (or as you swipe the bar), hour-by-hour timelines, hotel / food / tip cards and prev–next buttons. Deep links work: `…/#day-5` |
| Places in pictures | 31 credited photos, filterable by place, with a lightbox (arrow keys, Esc, swipe) |
| Watch before you go | 11 click-to-play YouTube videos (nothing loads from YouTube until you press play) |
| History & reading | Background paragraphs + Wikipedia, Wikivoyage and official tourism links, plus a slot for your own blog links |
| Good to know | Dress codes, ferry, sunrise/sunset, closures, safety, food, money, emergency numbers |
| Print | Printing hides navigation and shows the whole plan cleanly |

---

## 2. Files

```
index.html            page shell: header, hero, section headings, lightbox
css/styles.css        the full design system (colours, type, layout, print)
js/itinerary.js       ★ ALL trip content: dates, route, 7 days, videos, reading, tips
js/photos.js          photo credits + licences (one entry per photo)
js/app.js             renders the page from the two data files (you rarely touch this)
assets/hero-*.jpg     the hero photo, bundled locally so the first screen always loads
assets/photos/*.jpg   local copies of the gallery photos (keyed like js/photos.js)
assets/videos/*.jpg   thumbnail (poster) for each video, named by YouTube video ID
robots.txt            tells search engines not to index the page
```

`WhatsApp Image*.jpeg` in this folder are the original WhatsApp screenshots the plan was typed
from — the first four (the earlier draft) and the day-wise itinerary shared on 21 Dec 2026.
They are listed in `.gitignore` and are **not** needed by the site.

---

## 3. How to change things

Open **`js/itinerary.js`** in any editor. It is one big `window.TRIP = { … }` object with
comments. Save the file, refresh the browser.

### Dates and countdown
```js
meta: {
  startISO: "2026-12-23T00:00:00+05:30",  // countdown target
  endISO:   "2026-12-30T00:00:00+05:30",  // when "during the trip" switches to "completed"
}
```
During the trip the hero shows `Day N of 7` automatically. After 30 Dec it shows a short
"trip complete" message.

### A day's plan
Each entry in `days: [ … ]` has:

- `tabDate`, `dateLong`, `kicker`, `title`, `stayline`, `summary` — the heading area
- `timeline: [ { time, title, desc, tag: { label, kind } } ]` — the hour-by-hour list.
  `kind` picks the tag colour: `travel`, `must`, `tip`, `food`, `stay`, `optional`.
  Use `tag: null` for no tag.
- `hotel: { name, note, map }` or `null` — the dark "Where we stay" card (`map` is any URL)
- `food: [ { name, note } ]` — "What to eat" card
- `tip` — "Good to know today" card

If you add or remove a day, keep the `id` unique (`day-1`, `day-8`, …) and `num` in order.

### Flight details (Day 7)
The day-wise itinerary already gives the departure: **11:55 am from Trivandrum International
Airport (TRV)** on Tuesday 29 December, with a 9:00 am transfer from Poovar (32 km / 1 hr).
The airline, flight number and terminal are not known yet — search `itinerary.js` for
**"Airline and flight number"** in the last item of `day-7` and fill them in there (and in
`summary` / `stayline` if the time changes).

### Videos
Each entry in `videos: [ … ]` needs `id` (the 11 characters after `watch?v=` in the YouTube URL),
plus `title`, `channel`, `duration`, `place`, `category`, `lang` and `blurb`.
Videos embed via `youtube-nocookie.com` only after a click.

For a **new** video: drop its thumbnail at `assets/videos/<video-id>.jpg` (use
`https://i.ytimg.com/vi/<video-id>/hq720.jpg`). If the file is missing, the page fetches the
thumbnail from YouTube instead, so it still works.

### Blog links
At the end of each place's card in `reading: [ … ]` there is an empty `blogs: []`.
Add entries like:

```js
blogs: [
  { title: "A walk through Madurai's old town", source: "Blog name", url: "https://example.com/post" }
]
```
As soon as one entry exists, the "We'll add our favourite reads here soon" placeholder is replaced by your links.

### Photos
`js/photos.js` maps each photo key to its credit and licence:

```js
"ramanathaswamy-corridor": {
  "title": "…", "src": "assets/photos/ramanathaswamy-corridor.jpg",
  "remote": "https://upload.wikimedia.org/…1280px-…jpg",
  "page": "https://commons.wikimedia.org/wiki/File:…", "credit": "…", "license": "CC BY-SA 4.0", "wide": false
}
```

- To **swap a photo**: replace `assets/photos/<key>.jpg` with your own picture (same file name),
  or edit `src`.
- If a local file is missing, the page falls back to the `remote` Wikimedia URL.
- `page` is the Commons file page shown in the lightbox credit; `wide: true` makes that tile
  span two columns in the gallery. Which photos appear, their order, captions and filter
  place are set in `gallery.photos` inside `js/itinerary.js`.
- **Any local photo you add belongs to whoever took it** — keep the credit honest.

### Hero photo
The hero is bundled as `assets/hero-1920.jpg` (and `assets/hero-3840.jpg` for high-resolution
screens) and referenced in `index.html` on the `<img id="hero-img">` line and in the `<link rel="preload">`.
The original is
[“Panoramic view of sunrise at Kanyakumari”](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_sunrise_at_Kanyakumari.jpg)
by Wise Droid, CC BY-SA 4.0. To use a different hero, replace the two files or change the paths.

---

## 4. Put it online (free) — GitHub Pages

You need a free [GitHub](https://github.com) account. GitHub Pages serves these static files
straight from the repository — no build step, no server, nothing else to sign up for.

> **Visibility note:** on GitHub Free, a repository must be **public** for GitHub Pages to
> publish it (private repos need GitHub Pro/Team). The site is meant to be shared by link
> anyway and already tells search engines not to index it (`noindex, nofollow` + `robots.txt`),
> but in a public repo anyone can also see the source files. The WhatsApp screenshots are
> git-ignored and never leave your computer. GitHub Pages needs a verified email on the
> account, and the first publish can take a few minutes.

### Step 1 — create an empty repository on GitHub
1. Sign in at [github.com](https://github.com) → the **+** button (top right) → **New repository**.
2. **Repository name:** `south-india-trip-2026`
3. **Visibility:** **Public** (required for Pages on the free plan; **Private** works if you have GitHub Pro).
4. Leave **Add a README**, **Add .gitignore** and **Choose a license** switched **off** — this
   folder already has its own files (including a `.nojekyll` file that tells Pages to serve
   everything as-is).
5. Click **Create repository**. Keep the page open — you'll need the repo URL.

### Step 2 — push this folder to it
This folder is already a git repository with the first commit made. In PowerShell, from this
folder, replace `<your-username>` with your GitHub username and run:

```powershell
git remote add origin https://github.com/<your-username>/south-india-trip-2026.git
git push -u origin main
```

A browser window may pop up asking you to sign in to GitHub (Git Credential Manager) —
approve it once and the push finishes. No password or token needs to be typed into the
terminal.

### Step 3 — switch on GitHub Pages
1. On the repository page, click **Settings** (top tab) → **Pages** (left sidebar, under
   "Code, planning, and automation").
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. **Branch:** `main` · folder: `/ (root)` → **Save**.
4. Wait 1–3 minutes. The **Actions** tab shows a `pages build and deployment` run going green,
   and the **Settings → Pages** panel shows *"Your site is live at …"*:
   **`https://<your-username>.github.io/south-india-trip-2026/`**

Every later `git push` to `main` republishes automatically.

### Sharing it
- Anyone with the link can open it. It isn't listed anywhere and search engines are told not
  to index it, but there is no password (GitHub Pages can't do password/email gates).
- If you ever want an email-code gate, the same repo can also be served by Cloudflare Pages
  (free): Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to
  Git** → framework **None**, build command empty, output `/` → then **Zero Trust** →
  **Access** → **Applications** → **Add an application** → **Self-hosted** on that domain.
  That route also works with a private repo and gives the shorter
  `south-india-trip-2026.pages.dev` address (see the earlier draft of this guide, or ask).

### Updating the site later
Edit `js/itinerary.js` (or swap a photo) → commit → push:

```powershell
git add .
git commit -m "Add flight times"
git push
```

GitHub Pages republishes in about 1–2 minutes. Hard-refresh (Ctrl+F5) if the old version is
cached. If a push is ever rejected after you've edited on the GitHub website, run
`git pull --rebase` first, then `git push`.

---

## 5. Sources & credits

- **Itinerary, hotels, nights:** the day-wise itinerary shared on 21 December 2026 (WhatsApp
  screenshots), which supersedes the earlier draft: Day 1 arrival 19:45 · Day 2 Madurai
  sightseeing then drive to Rameswaram · Day 3 Rameswaram full day (Ramanathaswamy Temple, Agni
  Theertham, Five-faced Hanuman Temple, Pamban Bridge, House of Abdul Kalam) · Day 4 drive to
  Kanyakumari + Devi Temple, Vivekananda Rock Memorial & Thiruvalluvar Statue · Day 5 transfer
  to Poovar + leisure · Day 6 Poovar Beach & Trivandrum (Padmanabhaswamy Temple, Kuthiramalika,
  Zoo & Art Gallery subject to openings) · Day 7 breakfast, transfer, 11:55 departure from TRV.
  Dhanushkodi and Kovalam are no longer in the plan and their photos were replaced; Suchindram
  and Padmanabhapuram Palace remain only as an optional detour note on Day 5. Costs, room
  counts, meal plans and booking references from the messages were deliberately left out of the
  public page.
- **Drive distances/times:** as given in the itinerary (Madurai → Rameswaram ≈ 190 km / 3½ hr;
  Rameswaram → Kanyakumari ≈ 330 km / 6½ hr; Kanyakumari → Poovar ≈ 68 km / 2 hr; Poovar →
  Trivandrum airport ≈ 32 km / 1 hr); holiday traffic will be slower.
- **Timings, tickets & opening hours:** public sources checked on **21 December 2026** — Wikipedia, Wikivoyage, Tamil Nadu Tourism, Incredible India and Kerala Tourism pages (linked on each reading card), plus the official Padmanabhaswamy Temple site. Hours and prices change, especially in the last week of December; the page says so and flags things to re-check on the day. Where the itinerary lists a place "subject to opening days and timings" (the Zoo & Art Gallery on Monday 28 Dec) or where a ferry depends on weather (Rock Memorial), the page says so plainly.
- **Photos:** Wikimedia Commons, each under the licence shown in the lightbox (CC BY, CC BY-SA, public domain). Every photo is bundled locally in `assets/photos/` (with the Commons URL as a fallback); photographer and licence are stored in `js/photos.js` and shown when a photo is opened. The five new photos added on 21 Dec 2026 are Gandhi Memorial Museum (N. Vivekananthamoorthy, CC BY 4.0), Kanyakumari Devi Temple (Parvathisri, CC BY-SA 3.0), Kuthiramalika (Vinayaraj, CC BY-SA 4.0), Napier Museum (Hirumon, CC BY 3.0) and Poovar Beach (Hans A. Rosbach, CC BY-SA 3.0).
- **Videos:** embedded from YouTube and © their channels; titles and durations are theirs, and each card links to the original.

Built with care for the family · content last checked 21 December 2026.

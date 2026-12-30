# Dananjaya & Bhagya: Wedding and Homecoming invitation websites

One project, two websites, each styled after its printed card:

| Site | Date | Venue | Theme |
|---|---|---|---|
| **Wedding** | Fri 29 Jan 2027 | Hotel Suneragira, Nikaweratiya | Gold mandala, Kandyan dancers and elephants |
| **Homecoming** | Wed 3 Feb 2027 | Sleek Camellia, Kegalle | Burgundy calla lilies, gold script |

Both are single scrolling pages: intro screen (looping video + "Open Invitation"), landing photo,
countdown, families, event details, map, photo banner, RSVP form (with calendar reminder),
and a rotating wall of guest greetings. Free to build and host.

Each site saves RSVPs to its **own tab** in the **same Google Sheet**, plus a combined **Summary** tab.

---

## 1. Add the photos, music and videos (all in `public/`)

| File | What it is |
|---|---|
| `photos/photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg` | The three photos (see `public/photos/README.txt` for where each one appears) |
| `music.mp3` | Background music (a royalty-free track, e.g. from Pixabay Music) |
| `intro-wedding.mp4`, `intro-homecoming.mp4` | Optional intro videos. If missing, a themed screen with the names is shown instead |
| `og-wedding.jpg`, `og-homecoming.jpg` | The picture WhatsApp shows when the link is shared: **1200 x 630, under 300 KB** |

Video tip (small, muted, portrait):
`ffmpeg -i input.mov -vf "scale=-2:1280" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart public/intro-wedding.mp4`

The artwork in `public/art/` (mandala, dancers, lilies) was cropped from the two printed cards.

## 2. Check the details

Everything editable is in **`src/data/config.js`**: names, parents, dates, times, venues, RSVP phone
numbers, wording, colours and which photo goes where. Each site has its own block (`wedding`, `homecoming`).

## 3. Set up the Google Sheet (once, shared by both sites)

1. Create a new Google Sheet.
2. **Extensions -> Apps Script**, delete the sample code, paste in `apps-script/Code.gs`, save.
3. In the function dropdown choose **`setupSheets`** and click **Run**. Approve the permissions
   (click *Advanced -> Go to ... (unsafe)*; this is your own script, so it is safe).
   This creates the tabs **Wedding RSVPs**, **Homecoming RSVPs** and **Summary**.
4. **Deploy -> New deployment -> Web app**: Execute as **Me**, Who has access **Anyone**. Deploy.
5. Copy the **Web app URL** into `APPS_SCRIPT_URL` in `src/data/config.js` (one URL for both sites).
6. Test: choose **`testDoPost`** and Run. A test row appears in *Wedding RSVPs* (edit the event in that
   function to test the other tab). Delete the test row afterwards.

If you change `Code.gs` later: **Deploy -> Manage deployments -> Edit -> New version -> Deploy**.

**Summary tab:** rebuilt after every RSVP with, for each site and combined: responses, yes, no,
total guests (from yes), and messages left. You can download the whole sheet via
**File -> Download -> Microsoft Excel**.

## 4. Run it on your computer

```bash
npm install
npm run dev:wedding        # http://localhost:5173  (Wedding site)
npm run dev:homecoming     # http://localhost:5173  (Homecoming site)
```

## 5. Deploy both sites for free (Vercel)

1. Push this project to a GitHub repository.
2. On vercel.com (sign in with GitHub) -> **Add New -> Project** -> pick the repo.
   Before deploying set **Build Command** to `npm run build:wedding`. Output directory: `dist`. Deploy.
3. Add the **second site**: **Add New -> Project** -> pick the **same repo** again, this time with
   **Build Command** `npm run build:homecoming`. Deploy.
4. You now have two links, one per event. Put each live address in its env file and push again:
   - `.env.wedding` -> `VITE_SITE_URL=https://your-wedding-site.vercel.app`
   - `.env.homecoming` -> `VITE_SITE_URL=https://your-homecoming-site.vercel.app`

   (This makes the WhatsApp link preview show the right picture.)
5. Share each link in WhatsApp with the guests invited to that event.

Pushing to GitHub redeploys both sites automatically.

## Notes

- Greeting walls are separate: each site only shows greetings left on its own sheet tab.
- Only names and messages are ever sent back to the website; guest counts and times stay in the sheet.
- Optional spam protection: set the same secret in `SHARED_SECRET` (Code.gs) and `RSVP_SECRET` (config.js),
  then redeploy the script.
- WhatsApp caches link previews. If you change the preview image, test with a fresh link
  (add `?v=2` to the end).

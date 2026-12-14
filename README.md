# The Parkways website

## Local setup

Use Node 22.13 or later and npm. With nvm, run `nvm use` after installing the Node version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run the checks below before sharing a change.

## Checks

Run `npm run check` for lint, types, unit tests, and a production build. To run the browser checks against that local build:

```sh
npx playwright install chromium
npm run test:e2e
```

If Chromium is already installed, you can set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable. The suite only allows page reads from its loopback server. It blocks the booking API and external requests.

## Booking delivery

Live email is off by default. The form keeps the direct-email fallback when sending is unavailable. Delivery can only be enabled on a future Vercel production deployment with `BOOKING_MAIL_ENABLED=true`, the Gmail account credentials in `EMAIL_USER` and `EMAIL_PASS`, and a Redis REST endpoint and token in `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Keep the opt-in and credentials scoped to production.

The shared counter allows five attempts per minute from a Vercel client IP and 25 per minute across the site. When Redis is unavailable, the API returns an unavailable response before it contacts Gmail.

## Edit band content

- Upcoming show listings used by Home and Shows live in `src/common/data/shows.ts`. Use `YYYY-MM-DD` for new dates and put the show time in the separate `time` field.
- Edit the setlist in `src/common/data/coverSongs.ts`. Edit the featured release and press tracks in `src/common/data/epTracks.ts`. Home and Music share the release artwork, title, and tracks.
- Publish correctly encoded 30-second MP3 excerpts under `public/audio`. The original recordings are in `media/audio-originals`, outside the public directory. To make a preview, run `ffmpeg -i "source-file" -t 30 -map_metadata -1 -af afade=t=out:st=28:d=2 -c:a libmp3lame -b:a 128k "public/audio/song.mp3"`.
- Gallery paths live in `src/common/data/galleryPhotos.ts`. Media lives in `public`.
- The web press kit is under `src/app/EPK`. Its companion downloads are `public/EPK.pdf` and `public/Stage Plot.pdf`.

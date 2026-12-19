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

Live email is off by default. The booking page always offers direct email and shows the form only when delivery is configured. Delivery can only be enabled on a future Vercel production deployment with `BOOKING_MAIL_ENABLED=true`, the Gmail account credentials in `EMAIL_USER` and `EMAIL_PASS`, and a Redis REST endpoint and token in `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Keep the opt-in and credentials scoped to production.

The shared counter allows five attempts per minute from a Vercel client IP and 25 per minute across the site. When Redis is unavailable, the API returns an unavailable response before it contacts Gmail.

## Edit band content

- Upcoming show listings used by Home and Shows live in `src/common/data/shows.ts`. Use `YYYY-MM-DD` for new dates and put the show time in the separate `time` field.
- Edit the cover setlist in `src/common/data/coverSongs.ts`. The homepage highlights songs from that list.
- Add approved new band photos and show artwork to `public` as available.
- The web press kit is under `src/app/EPK`.
- Previous site photos, recordings, press documents, and merchandise imagery are retained locally under `media/previous-site`, outside the public website directory. Original recordings remain in `media/audio-originals`.

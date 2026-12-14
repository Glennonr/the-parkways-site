import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { release, pressTracks } from "../src/common/data/epTracks.ts";
import { getUpcomingShows } from "../src/common/data/shows.ts";

test("upcoming dates sort by show day in New Jersey and still accept legacy entries", () => {
  const now = new Date("2027-01-02T02:00:00Z"); // Still January 1 in New Jersey.
  const sample = (id, date) => ({ id, date, venue: "Example", ticketLink: "", image: "", headline: "" });
  const shows = getUpcomingShows(now, [
    sample(1, "2027-02-01"),
    sample(2, "2026-12-31"),
    sample(3, "6pm January 1, 2027"),
    sample(4, "invalid"),
  ]);
  assert.deepEqual(shows.map(show => [show.id, show.day, show.time]), [
    [3, "2027-01-01", "6pm"],
    [1, "2027-02-01", undefined],
  ]);
});

test("every public excerpt is an MP3 smaller than 500 KiB", async () => {
  const paths = new Set([...release.tracks, ...pressTracks].map(track => track.audioPreview));
  for (const path of paths) {
    const audio = await readFile(new URL(`../public${path}`, import.meta.url));
    const id3 = audio.subarray(0, 3).toString("ascii") === "ID3";
    const frame = audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0;
    assert.ok(id3 || frame, `${path} is not tagged or framed as MP3`);
    assert.ok(audio.byteLength < 500 * 1024, `${path} exceeds the preview size budget`);
  }
});

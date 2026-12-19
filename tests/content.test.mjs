import assert from "node:assert/strict";
import test from "node:test";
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

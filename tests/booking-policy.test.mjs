import assert from "node:assert/strict";
import test from "node:test";
import { getBookingMailConfig, reserveBookingAttempt } from "../src/app/api/book/booking-policy.ts";

const production = {
  NODE_ENV: "production",
  VERCEL: "1",
  VERCEL_ENV: "production",
  BOOKING_MAIL_ENABLED: "true",
  EMAIL_USER: "band@example.invalid",
  EMAIL_PASS: "placeholder",
  UPSTASH_REDIS_REST_URL: "https://redis.example.invalid",
  UPSTASH_REDIS_REST_TOKEN: "placeholder",
};

test("live mail requires an explicit Vercel production opt-in and shared limiter configuration", () => {
  assert.ok(getBookingMailConfig(production));
  for (const override of [
    { BOOKING_MAIL_ENABLED: undefined }, { BOOKING_MAIL_ENABLED: "false" },
    { VERCEL_ENV: "preview" }, { VERCEL: undefined }, { NODE_ENV: "development" },
    { EMAIL_PASS: "" }, { UPSTASH_REDIS_REST_TOKEN: "" }, { UPSTASH_REDIS_REST_URL: "http://example.invalid" },
  ]) {
    assert.equal(getBookingMailConfig({ ...production, ...override }), null);
  }
});

test("the Redis reservation includes a site-wide cap and a hashed visitor cap", async () => {
  const config = getBookingMailConfig(production);
  const ip = "203.0.113.12";
  let command;
  const simulatedRequest = async (url, options) => {
    assert.equal(url, "https://redis.example.invalid/");
    assert.equal(options.method, "POST");
    assert.equal(options.redirect, "error");
    command = JSON.parse(options.body);
    return Response.json({ result: 17 });
  };

  assert.equal(await reserveBookingAttempt(config.redis, ip, simulatedRequest), 17);
  assert.equal(command[0], "EVAL");
  assert.equal(command[2], 2);
  assert.match(command[4], /:visitor:[a-f0-9]{64}$/);
  assert.ok(!JSON.stringify(command).includes(ip));
  assert.deepEqual(command.slice(5), [60, 25, 5]);

  await reserveBookingAttempt(config.redis, "invalid", simulatedRequest);
  assert.equal(command[2], 1);
  assert.deepEqual(command.slice(4), [60, 25]);
});

test("the limiter rejects service failures and unexpected replies", async () => {
  const config = getBookingMailConfig(production);
  await assert.rejects(reserveBookingAttempt(config.redis, null, async () => new Response(null, { status: 503 })));
  await assert.rejects(reserveBookingAttempt(config.redis, null, async () => Response.json({ result: null })));
  assert.equal(await reserveBookingAttempt(config.redis, null, async () => Response.json({ result: 0 })), 0);
});

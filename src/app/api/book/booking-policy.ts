import { createHash } from "node:crypto";
import { isIP } from "node:net";

const windowSeconds = 60;
const allVisitors = "the-parkways:booking:v1:global";

// Check both budgets and reserve an attempt atomically across server instances.
const reserveScript = `
local wait = 0
for index, key in ipairs(KEYS) do
  if tonumber(redis.call("GET", key) or "0") >= tonumber(ARGV[index + 1]) then
    wait = math.max(wait, redis.call("TTL", key), 1)
  end
end
if wait > 0 then return wait end
for _, key in ipairs(KEYS) do
  if redis.call("INCR", key) == 1 then
    redis.call("EXPIRE", key, ARGV[1])
  end
end
return 0
`;

export function getBookingMailConfig(env: NodeJS.ProcessEnv) {
  if (env.BOOKING_MAIL_ENABLED !== "true" || env.NODE_ENV !== "production" ||
      env.VERCEL !== "1" || env.VERCEL_ENV !== "production") {
    return null;
  }

  const user = env.EMAIL_USER;
  const pass = env.EMAIL_PASS;
  const token = env.UPSTASH_REDIS_REST_TOKEN;
  const endpoint = URL.parse(env.UPSTASH_REDIS_REST_URL ?? "");
  if (!user || !pass || !token || endpoint?.protocol !== "https:" ||
      endpoint.username || endpoint.password || endpoint.search || endpoint.hash) {
    return null;
  }

  return { user, pass, redis: { url: endpoint.href, token } };
}

type RedisConfig = NonNullable<ReturnType<typeof getBookingMailConfig>>["redis"];

export async function reserveBookingAttempt(config: RedisConfig, ip: string | null, request = fetch) {
  const keys = [allVisitors];
  const limits = [25];

  // Only the production Vercel route calls this with the ingress-supplied IP.
  if (ip && isIP(ip)) {
    const visitor = createHash("sha256").update(ip).digest("hex");
    keys.push(`the-parkways:booking:v1:visitor:${visitor}`);
    limits.push(5);
  }

  const response = await request(config.url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.token}` },
    body: JSON.stringify(["EVAL", reserveScript, keys.length, ...keys, windowSeconds, ...limits]),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(5_000),
  });

  if (!response.ok) throw new Error("Booking rate limit unavailable");
  const { result }: { result?: unknown } = await response.json();
  if (typeof result !== "number" || !Number.isInteger(result) || result < 0 || result > windowSeconds) {
    throw new Error("Invalid booking rate limit response");
  }
  return result;
}

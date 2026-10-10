import { Redis } from "@upstash/redis"

// Days are bucketed in Tehran time so "today" matches the audience's calendar.
export const VIEWS_TIME_ZONE = "Asia/Tehran"

// One Redis hash: field = YYYY-MM-DD, value = views that day.
const KEY = "views:daily"

// Created on first use so builds don't need the database credentials.
// Reads UPSTASH_REDIS_REST_URL/TOKEN or KV_REST_API_URL/TOKEN (what Vercel injects).
let redis: Redis | undefined
const db = () => (redis ??= Redis.fromEnv())

// en-CA formats as YYYY-MM-DD, which sorts correctly as text.
export function dayKey(daysAgo = 0) {
  const date = new Date(Date.now() - daysAgo * 86_400_000)
  return new Intl.DateTimeFormat("en-CA", { timeZone: VIEWS_TIME_ZONE }).format(date)
}

export async function recordView() {
  await db().hincrby(KEY, dayKey(), 1)
}

export async function getDailyViews() {
  const all = (await db().hgetall<Record<string, number>>(KEY)) ?? {}
  return Object.entries(all)
    .map(([day, count]) => ({ day, count: Number(count) }))
    .sort((a, b) => b.day.localeCompare(a.day))
}

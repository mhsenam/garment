import { userAgent } from "next/server"

import { recordView } from "@/lib/views"

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(" ")

// ponytail: no rate limiting or bot filtering, every POST counts. Add an IP/cookie dedupe if numbers look inflated.
export async function POST(req: Request) {
  const { device, os, browser } = userAgent(req)
  // Vercel sets x-forwarded-for; the first entry is the visitor.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "-"
  await recordView({
    at: Date.now(),
    ip,
    // The UA parser leaves desktops without a device type.
    device: join(device.vendor, device.model) || device.type || "Desktop",
    os: join(os.name, os.version) || "-",
    browser: join(browser.name, browser.major) || "-",
  })
  return new Response(null, { status: 204 })
}

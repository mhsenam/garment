import { recordView } from "@/lib/views"

// ponytail: no rate limiting or bot filtering, every POST counts. Add an IP/cookie dedupe if numbers look inflated.
export async function POST() {
  await recordView()
  return new Response(null, { status: 204 })
}

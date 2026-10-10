"use client"

import { useEffect } from "react"

// Module-level flag so React Strict Mode's double effect run in dev counts once.
let sent = false

export function ViewTracker() {
  useEffect(() => {
    if (sent) return
    sent = true
    navigator.sendBeacon("/api/views")
  }, [])
  return null
}

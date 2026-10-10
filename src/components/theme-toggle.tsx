"use client"

import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// No React state: the icons swap via the `dark` class, which the layout script sets before paint.
export function ThemeToggle({ className }: { className?: string }) {
  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement
    const apply = () => {
      const dark = root.classList.toggle("dark")
      localStorage.setItem("theme", dark ? "dark" : "light")
    }

    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply()

    // Grow the new theme as a circle from the button (its center, so keyboard toggles work too).
    const b = e.currentTarget.getBoundingClientRect()
    const x = b.left + b.width / 2
    const y = b.top + b.height / 2
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" }
      )
    })
  }

  return (
    <Button variant="ghost" size="icon-lg" onClick={toggle} aria-label="تغییر حالت روشن و تیره" className={cn("size-10 rounded-full", className)}>
      <Sun className="hidden size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
    </Button>
  )
}

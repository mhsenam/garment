"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { ArrowLeft, Menu } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const links = [
  { href: "#home", label: "خانه" },
  { href: "#portfolio", label: "نمونه‌کارها" },
  { href: "#services", label: "خدمات" },
  { href: "#booking", label: "درخواست مشاوره" },
  { href: "#contact", label: "تماس با ما" },
]

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="GARMENT TEAM"
      width={406}
      height={495}
      fetchPriority="high"
      // Transparent logo: brand blue in light mode, white in dark mode.
      className={cn("w-auto dark:brightness-0 dark:invert", className)}
    />
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  // Radix locks page scroll while the sheet is open, so scroll to the section only after it closes.
  const target = useRef<string | null>(null)

  return (
    <header data-anim="header" className="sticky top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div className="glass relative mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-3 rounded-2xl px-3 shadow-[0_8px_30px_rgba(12,22,59,.08)] md:h-[72px] md:rounded-full md:px-4 dark:shadow-[0_8px_30px_rgba(0,0,0,.35)]">
        <a href="#home" aria-label="گارمنت" className="shrink-0">
          <Logo className="h-11 md:h-12" />
        </a>

        <nav className="hidden items-center gap-1 text-[13px] font-bold lg:flex">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 transition-colors hover:bg-secondary hover:text-primary",
                i === 0 && "bg-secondary text-primary"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button
            asChild
            size="lg"
            data-magnetic
            className="hidden h-11 rounded-full px-5 font-extrabold shadow-[0_8px_24px_-6px] shadow-primary/60 transition-colors md:inline-flex"
          >
            <a href="#booking">
              درخواست مشاوره <ArrowLeft />
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="size-10 rounded-full bg-transparent lg:hidden" aria-label="منو">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(20rem,85vw)] p-6"
              onCloseAutoFocus={(e) => {
                if (!target.current) return
                e.preventDefault()
                document.querySelector(target.current)?.scrollIntoView()
                history.replaceState(null, "", target.current)
                target.current = null
              }}
            >
              <SheetTitle className="sr-only">منو</SheetTitle>
              <Logo className="h-12 self-start" />
              <nav className="mt-6 flex flex-col gap-1 font-heading text-lg font-bold">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      target.current = l.href
                      setOpen(false)
                    }}
                    className="rounded-xl px-4 py-3 transition-colors hover:bg-secondary hover:text-primary"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div data-anim="progress" className="absolute inset-x-6 -bottom-px h-0.5 origin-right scale-x-0 rounded-full bg-linear-to-l from-primary via-violet to-cyan motion-reduce:hidden md:inset-x-10" />
      </div>
    </header>
  )
}

"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { ArrowLeft, Menu } from "lucide-react"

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

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  // Radix locks page scroll while the sheet is open, so scroll to the section only after it closes.
  const target = useRef<string | null>(null)

  return (
    <header data-anim="header" className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-lg">
      <div data-anim="progress" className="absolute inset-x-0 -bottom-px h-0.5 origin-right scale-x-0 bg-linear-to-l from-primary to-[#5b82ff] motion-reduce:hidden" />
      <div className="wrap flex min-h-16 items-center justify-between gap-4 md:min-h-[82px] md:gap-6">
        <a href="#home" aria-label="گارمنت">
          <Image src="/images/logo.jpg" alt="GARMENT TEAM" width={420} height={513} fetchPriority="high" className="h-12 w-auto md:h-[70px]" />
        </a>

        <nav className="hidden items-center gap-[26px] text-[13px] font-bold md:flex">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "relative py-1.5 transition-colors hover:text-primary",
                i === 0 && "text-primary after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:rounded-full after:bg-primary"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <Button asChild size="lg" data-magnetic className="hidden h-11 rounded-xl px-5 font-extrabold transition-colors md:inline-flex">
          <a href="#booking">
            درخواست مشاوره <ArrowLeft />
          </a>
        </Button>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-lg" className="size-11 rounded-xl md:hidden" aria-label="منو">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-72 p-6"
            onCloseAutoFocus={(e) => {
              if (!target.current) return
              e.preventDefault()
              document.querySelector(target.current)?.scrollIntoView()
              history.replaceState(null, "", target.current)
              target.current = null
            }}
          >
            <SheetTitle className="sr-only">منو</SheetTitle>
            <nav className="mt-8 flex flex-col gap-1 text-base font-bold">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    target.current = l.href
                    setOpen(false)
                  }}
                  className="rounded-xl px-4 py-3 hover:bg-secondary hover:text-primary"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

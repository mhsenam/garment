"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

/*
 * All page motion lives here, driven by data attributes in the markup:
 *   data-anim="header" | "dock"          intro slide-ins
 *   data-anim="hero-title"               words rise out of a mask on load
 *   data-anim="hero-item"                fade up in sequence on load
 *   data-anim="hero-media"               clip-path reveal + parallax image
 *   data-anim="split"                    heading words rise on scroll
 *   data-anim="reveal"                   fade up on scroll
 *   data-anim="stagger"                  children pop in on scroll (batched)
 *   data-anim="from-start" | "from-end"  slide in from the reading start/end side
 *   data-anim="progress"                 scroll progress bar
 *   data-anim="float"                    endless drifting glow
 *   data-anim-icon                       icon pop inside a stagger child
 *   data-magnetic                        follows the pointer on desktop
 *   data-spotlight                       feeds --x/--y to the .spotlight glow (globals.css)
 * Elements are hidden by CSS until this runs (see globals.css), and nothing
 * animates when the user prefers reduced motion.
 */

const EASE = "power3.out"
const START = "top 88%"

const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel)

// Split into masked words and lift them in; revert afterwards so the mask
// can't clip Persian descenders once the motion is over.
function riseWords(el: HTMLElement, vars: gsap.TweenVars) {
  const split = SplitText.create(el, { type: "words", mask: "words" })
  gsap.set(el, { autoAlpha: 1 })
  return gsap.from(split.words, {
    yPercent: 115,
    duration: 1,
    stagger: 0.07,
    ease: "power4.out",
    onComplete: () => split.revert(),
    ...vars,
  })
}

export function Animations() {
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Intro timeline
      const intro = gsap.timeline({ defaults: { ease: EASE, duration: 0.9 } })
      intro.from(all('[data-anim="header"]'), { yPercent: -100, autoAlpha: 0, duration: 0.7 })

      const title = document.querySelector<HTMLElement>('[data-anim="hero-title"]')
      if (title) intro.add(riseWords(title, { stagger: 0.09 }), "-=0.25")

      intro.from(all('[data-anim="hero-item"]'), { y: 32, autoAlpha: 0, stagger: 0.1 }, "-=0.7")

      all('[data-anim="hero-media"]').forEach((media) => {
        const img = media.querySelector("img")
        intro.fromTo(
          media,
          { clipPath: "inset(14% 10% 14% 10% round 34px)", autoAlpha: 0 },
          { clipPath: "inset(0% 0% 0% 0% round 34px)", autoAlpha: 1, duration: 1.5, ease: "expo.out" },
          0.35
        )
        if (!img) return
        // Scaled past 1 so the parallax drift never exposes an edge.
        intro.fromTo(img, { scale: 1.45 }, { scale: 1.12, duration: 1.8, ease: "expo.out" }, 0.35)
        gsap.to(img, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: media, start: "top top", end: "bottom top", scrub: true },
        })
      })

      intro.from(all('[data-anim="dock"]'), { yPercent: 160, autoAlpha: 0, duration: 0.8, ease: "back.out(1.5)" }, "-=0.6")

      // Scroll progress
      gsap.fromTo(
        all('[data-anim="progress"]'),
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
      )

      // Section headings
      all('[data-anim="split"]').forEach((el) => {
        riseWords(el, { scrollTrigger: { trigger: el, start: START, once: true } })
      })

      // Simple fade-ups
      const reveals = all('[data-anim="reveal"]')
      gsap.set(reveals, { autoAlpha: 0, y: 40 })
      ScrollTrigger.batch(reveals, {
        start: START,
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: EASE }),
      })

      // Card groups
      const cards = all('[data-anim="stagger"] > *')
      gsap.set(cards, { autoAlpha: 0, y: 60, scale: 0.94 })
      ScrollTrigger.batch(cards, {
        start: START,
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, scale: 1, duration: 1, stagger: 0.1, ease: "expo.out" })
          const icons = batch.flatMap((el) => [...el.querySelectorAll("[data-anim-icon]")])
          if (icons.length) {
            gsap.from(icons, { scale: 0, rotate: -35, duration: 0.8, stagger: 0.1, delay: 0.25, ease: "back.out(2.2)" })
          }
        },
      })

      // Side slides. The page is RTL, so "start" is the right edge.
      for (const [sel, x] of [['[data-anim="from-start"]', 90], ['[data-anim="from-end"]', -90]] as const) {
        all(sel).forEach((el) => {
          gsap.from(el, { x, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: START, once: true } })
        })
      }

      // Ambient glow
      all('[data-anim="float"]').forEach((el, i) => {
        gsap.to(el, { xPercent: 35, yPercent: 25, scale: 1.25, duration: 6 + i, repeat: -1, yoyo: true, ease: "sine.inOut" })
      })
    })

    // Magnetic buttons, only with a real mouse.
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = all("[data-magnetic]").map((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" })
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" })
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - r.left - r.width / 2) * 0.3)
          yTo((e.clientY - r.top - r.height / 2) * 0.4)
        }
        const leave = () => {
          xTo(0)
          yTo(0)
        }
        el.addEventListener("pointermove", move)
        el.addEventListener("pointerleave", leave)
        return () => {
          el.removeEventListener("pointermove", move)
          el.removeEventListener("pointerleave", leave)
        }
      })
      // One delegated listener drives every spotlight card.
      const spot = (e: PointerEvent) => {
        const el = (e.target as Element).closest<HTMLElement>("[data-spotlight]")
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty("--x", `${e.clientX - r.left}px`)
        el.style.setProperty("--y", `${e.clientY - r.top}px`)
      }
      document.addEventListener("pointermove", spot, { passive: true })

      return () => {
        cleanups.forEach((c) => c())
        document.removeEventListener("pointermove", spot)
      }
    })

    return () => mm.revert()
  })

  return null
}

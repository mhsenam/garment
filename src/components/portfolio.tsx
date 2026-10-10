"use client"

import Image from "next/image"
import { useState } from "react"
import { Play, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const VIDEO_A = "https://videos.pexels.com/video-files/5354691/5354691-hd_1920_1080_25fps.mp4"
const VIDEO_B = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

type Video = { title: string; sub: string; poster: string; src: string; aria: string }

const landscape: Video[] = [
  { title: "پوشش نمایشگاه", sub: "ویدیوی افقی ۰۱", poster: "/images/landscape-1.jpg", src: VIDEO_A, aria: "پخش ویدیوی افقی اول" },
  { title: "معرفی غرفه", sub: "ویدیوی افقی ۰۲", poster: "/images/landscape-2.jpg", src: VIDEO_B, aria: "پخش ویدیوی افقی دوم" },
  { title: "معرفی محصولات", sub: "ویدیوی افقی ۰۳", poster: "/images/landscape-3.jpg", src: VIDEO_A, aria: "پخش ویدیوی افقی سوم" },
]

const portrait: Video[] = [
  { title: "ریلز نمایشگاهی", sub: "عمودی ۰۱", poster: "/images/portrait-1.jpg", src: VIDEO_B, aria: "پخش ویدیوی عمودی اول" },
  { title: "استوری و موبایل‌گرافی", sub: "عمودی ۰۲", poster: "/images/portrait-2.jpg", src: VIDEO_A, aria: "پخش ویدیوی عمودی دوم" },
  { title: "معرفی کوتاه محصول", sub: "عمودی ۰۳", poster: "/images/portrait-3.jpg", src: VIDEO_B, aria: "پخش ویدیوی عمودی سوم" },
]

// Add or remove entries (and files in public/images) to change the gallery.
const photos = Array.from({ length: 10 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0")
  return { src: `/images/photo-${n}.jpg`, alt: `عکس نمونه شماره ${i + 1}`, label: `باز کردن عکس شماره ${i + 1}`, caption: `عکس نمایشگاهی ${n}` }
})

// Phones: a swipeable row that bleeds to the panel edge. sm+: a normal grid.
const swipeRow =
  "no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-4 sm:mx-0 sm:grid sm:overflow-visible sm:p-0"

type Media = { type: "video"; src: string } | { type: "image"; src: string; alt: string }

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("rounded-full border border-primary/15 bg-secondary px-3 py-1.5 text-xs font-extrabold whitespace-nowrap text-secondary-foreground", className)}>
      {children}
    </span>
  )
}

// A middle dot next to a Persian digit reads as "۰", so separate with a thin rule.
const Sep = () => <span aria-hidden className="mx-1.5 inline-block h-3 w-px bg-primary/30 align-middle" />

function ShowcaseHeading({ title, desc, children, className }: { title: string; desc: string; children: React.ReactNode; className?: string }) {
  return (
    <div data-anim="reveal" className={cn("mt-2 mb-4 flex items-start justify-between gap-3.5 sm:items-center", className)}>
      <div>
        <h3 className="font-heading text-[21px] leading-normal font-extrabold sm:text-[25px]">{title}</h3>
        <p className="text-xs text-muted-foreground sm:text-[13px]">{desc}</p>
      </div>
      {children}
    </div>
  )
}

function VideoTile({ video, portrait, onOpen, className }: { video: Video; portrait?: boolean; onOpen: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={video.aria}
      onClick={onOpen}
      className={cn(
        "group relative isolate block w-full overflow-hidden rounded-3xl border bg-muted text-start shadow-soft outline-none transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-[0_20px_50px_-20px] hover:shadow-primary/50 focus-visible:ring-3 focus-visible:ring-primary",
        "after:absolute after:inset-x-0 after:top-[40%] after:bottom-0 after:bg-linear-to-b after:from-transparent after:to-[rgba(6,14,46,.76)]",
        portrait ? "aspect-9/16 max-h-[495px]" : "aspect-video md:min-h-[210px]",
        className
      )}
    >
      <Image
        src={video.poster}
        alt=""
        fill
        sizes={portrait ? "(min-width: 920px) 300px, (min-width: 640px) 33vw, 60vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw"}
        className="object-cover transition-transform duration-450 group-hover:scale-104"
      />
      <span className="absolute top-3.5 left-3.5 z-10 grid size-12 place-items-center rounded-full bg-white/85 text-primary shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2s] motion-reduce:hidden" />
        <Play className="relative fill-current" />
      </span>
      <span className="absolute inset-x-4 bottom-4 z-10 text-white sm:inset-x-[18px]">
        <b className={cn("block font-heading leading-snug font-extrabold", portrait ? "text-base md:text-lg" : "text-lg")}>{video.title}</b>
        <span className="block text-xs opacity-85">{video.sub}</span>
      </span>
    </button>
  )
}

export function Portfolio() {
  const [media, setMedia] = useState<Media | null>(null)
  const openVideo = (v: Video) => setMedia({ type: "video", src: v.src })

  return (
    <div className="glass rounded-[32px] p-4 shadow-soft md:p-7">
      <ShowcaseHeading title="ویدیوهای افقی" desc="۳ جایگاه بزرگ برای پوشش غرفه، گزارش و معرفی محصولات">
        <Pill>16:9<Sep />۳ ویدیو</Pill>
      </ShowcaseHeading>
      <div data-anim="stagger" className={cn(swipeRow, "sm:grid-cols-2 sm:gap-[15px] lg:grid-cols-3")}>
        {landscape.map((v, i) => (
          <VideoTile key={v.sub} video={v} onOpen={() => openVideo(v)} className={cn("w-[85%] shrink-0 snap-start sm:w-full", i === 2 && "sm:max-lg:col-span-2")} />
        ))}
      </div>

      <ShowcaseHeading title="ویدیوهای عمودی" desc="سه قاب ویژه ریلز، استوری و محتوای موبایلی" className="mt-8 sm:mt-[42px]">
        <Pill>9:16<Sep />۳ ویدیو</Pill>
      </ShowcaseHeading>
      <div data-anim="stagger" className={cn(swipeRow, "mx-auto max-w-[920px] sm:grid-cols-3 sm:gap-2.5 md:gap-4")}>
        {portrait.map((v) => (
          <VideoTile key={v.sub} video={v} portrait onOpen={() => openVideo(v)} className="w-[60%] shrink-0 snap-start sm:w-full" />
        ))}
      </div>

      <Carousel opts={{ direction: "rtl", align: "start" }} aria-label="گالری عکس کشویی">
        <ShowcaseHeading title="گالری عکس‌ها" desc="به چپ و راست بکشید یا از فلش‌ها استفاده کنید" className="mt-8 sm:mt-[42px]">
          <div className="flex items-center gap-1 sm:gap-2">
            <Pill className="max-sm:hidden">{photos.length.toLocaleString("fa-IR")} عکس</Pill>
            <CarouselPrevious aria-label="عکس قبلی" className="static size-10 bg-transparent text-primary hover:bg-secondary" />
            <CarouselNext aria-label="عکس بعدی" className="static size-10 bg-transparent text-primary hover:bg-secondary" />
          </div>
        </ShowcaseHeading>
        <CarouselContent data-anim="stagger" className="pt-1 pb-[18px]">
          {photos.map((p) => (
            <CarouselItem key={p.src} className="basis-[80%] sm:basis-[42%] lg:basis-[clamp(220px,29%,350px)]">
              <figure
                role="button"
                tabIndex={0}
                aria-label={p.label}
                onClick={() => setMedia({ type: "image", src: p.src, alt: p.alt })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setMedia({ type: "image", src: p.src, alt: p.alt })
                  }
                }}
                className="group relative m-0 aspect-4/3 overflow-hidden rounded-[22px] border bg-muted shadow-[0_8px_22px_rgba(18,36,94,.08)] outline-none focus-visible:ring-3 focus-visible:ring-primary"
              >
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 350px, (min-width: 640px) 42vw, 80vw" className="object-cover transition-transform duration-300 group-hover:scale-104" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-[#09122cbf] px-[15px] pt-[25px] pb-[11px] font-heading text-[13px] font-bold text-white">
                  {p.caption}
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <p className="mx-0.5 mt-3.5 text-xs text-muted-foreground">
        تصاویر و ویدیوهای فعلی صرفاً نمونه نمایشی هستند و پس از دریافت فایل‌های اصلی جایگزین می‌شوند.
      </p>

      <Dialog open={media !== null} onOpenChange={(open) => !open && setMedia(null)}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-[rgba(10,16,40,.82)]"
          aria-describedby={undefined}
          className="max-w-[min(1080px,calc(100%-2.5rem))] bg-transparent p-0 ring-0 sm:max-w-[min(1080px,calc(100%-2.5rem))]"
        >
          <DialogTitle className="sr-only">{media?.type === "image" ? media.alt : "پخش ویدیو"}</DialogTitle>
          <DialogClose asChild>
            <Button size="icon-lg" variant="outline" className="absolute -top-12 end-0 rounded-full border-0 bg-white" aria-label="بستن">
              <X />
            </Button>
          </DialogClose>
          {media?.type === "video" && (
            <video controls autoPlay playsInline src={media.src} className="max-h-[82vh] w-full rounded-[22px] bg-black object-contain" />
          )}
          {media?.type === "image" && (
            // eslint-disable-next-line @next/next/no-img-element -- full-size lightbox view, natural dimensions unknown
            <img src={media.src} alt={media.alt} className="max-h-[82vh] w-full rounded-[22px] bg-black object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

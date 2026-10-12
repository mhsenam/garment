"use client"

import Image from "next/image"
import { useState } from "react"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

// `id` is the Aparat video hash: aparat.com/v/<id>
const videos = [
  { id: "oif8619", title: "زامیاد", sub: "نمایشگاه راه‌سازی مشهد" },
  { id: "fmx745o", title: "نمایشگاه نهاده‌ها", sub: "مشهد ۱۴۰۴" },
  { id: "eya7ep5", title: "اینگل", sub: "نمایشگاه ساختمان ۱۴۰۴" },
  { id: "rsmdrm9", title: "گلدیران", sub: "نمایشگاه ساختمان مشهد" },
  { id: "cbkusgc", title: "کلار", sub: "تصویربرداری غرفه" },
  { id: "imib3sq", title: "بانک صادرات", sub: "نمایشگاه مشهد" },
]

// Add or remove file names (in public/photos) to change the gallery.
const photos = [
  "DSC09034.JPG",
  "DSC09580.JPG",
  "IMAGE 2026-10-11 14_26_37.jpg",
  "IMAGE 2026-10-11 14_27_08.jpg",
  "IMAGE 2026-10-11 14_36_34.jpg",
  "IMAGE 2026-10-11 14_43_30.jpg",
  "IMAGE 2026-10-11 14_43_49.jpg",
  "IMAGE 2026-10-11 14_44_10.jpg",
].map((file, i) => {
  const n = String(i + 1).padStart(2, "0")
  return { src: `/photos/${file}`, alt: `عکس نمونه شماره ${i + 1}`, label: `باز کردن عکس شماره ${i + 1}`, caption: `عکس نمایشگاهی ${n}` }
})

// Phones: a swipeable row that bleeds to the panel edge. sm+: a normal grid.
const swipeRow =
  "no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-4 sm:mx-0 sm:grid sm:overflow-visible sm:p-0"

type Photo = { src: string; alt: string }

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

function VideoTile({ video, className }: { video: (typeof videos)[number]; className?: string }) {
  return (
    <figure className={cn("m-0", className)}>
      <div className="aspect-video overflow-hidden rounded-3xl border bg-muted shadow-soft">
        <iframe
          src={`https://www.aparat.com/video/video/embed/videohash/${video.id}/vt/frame`}
          title={`${video.title}، ${video.sub}`}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          className="size-full"
        />
      </div>
      <figcaption className="mt-2.5 px-1">
        <b className="block font-heading text-base leading-snug font-extrabold md:text-lg">{video.title}</b>
        <span className="block text-xs text-muted-foreground">{video.sub}</span>
      </figcaption>
    </figure>
  )
}

export function Portfolio() {
  const [photo, setPhoto] = useState<Photo | null>(null)

  return (
    <div className="glass rounded-[32px] p-4 shadow-soft md:p-7">
      <ShowcaseHeading title="ویدیوها" desc="پوشش غرفه‌ها و نمایشگاه‌ها، پخش مستقیم از آپارات">
        <Pill>16:9<Sep />{videos.length.toLocaleString("fa-IR")} ویدیو</Pill>
      </ShowcaseHeading>
      <div data-anim="stagger" className={cn(swipeRow, "sm:grid-cols-2 sm:gap-[15px] lg:grid-cols-3")}>
        {videos.map((v) => (
          <VideoTile key={v.id} video={v} className="w-[85%] shrink-0 snap-start sm:w-full" />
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
                onClick={() => setPhoto(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setPhoto(p)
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

      <Dialog open={photo !== null} onOpenChange={(open) => !open && setPhoto(null)}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-[rgba(10,16,40,.82)]"
          aria-describedby={undefined}
          className="max-w-[min(1080px,calc(100%-2.5rem))] bg-transparent p-0 ring-0 sm:max-w-[min(1080px,calc(100%-2.5rem))]"
        >
          <DialogTitle className="sr-only">{photo?.alt}</DialogTitle>
          <DialogClose asChild>
            <Button size="icon-lg" variant="outline" className="absolute -top-12 end-0 rounded-full border-0 bg-white" aria-label="بستن">
              <X />
            </Button>
          </DialogClose>
          {photo && (
            // Optimized so the 7000px originals aren't downloaded; width/height only set the ratio, object-contain handles the rest.
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1920}
              height={1280}
              sizes="(min-width: 1120px) 1080px, 100vw"
              className="max-h-[82vh] w-full rounded-[22px] bg-black object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

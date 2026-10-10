import Image from "next/image"
import { Fragment } from "react"
import {
  ArrowLeft,
  Camera,
  Check,
  Clapperboard,
  Drone,
  Gift,
  Images,
  MessageCircle,
  Mic,
  Phone,
  Play,
  Send,
  Smartphone,
  Sparkle,
  Users,
  Video,
  Zap,
} from "lucide-react"

import { Animations } from "@/components/animations"
import { BookingForm } from "@/components/booking-form"
import { Portfolio } from "@/components/portfolio"
import { Logo, SiteHeader } from "@/components/site-header"
import { ViewTracker } from "@/components/view-tracker"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const PHONE_DISPLAY = "09015550194"
const TEL = "tel:+989015550194"
const WHATSAPP = "https://wa.me/989015550194"
const TELEGRAM = "https://t.me/+989015550194"

const features = [
  { icon: Users, label: "تیم حرفه‌ای و با تجربه" },
  { icon: Camera, label: "تجهیزات کامل و به روز" },
  { icon: Zap, label: "تحویل باکیفیت و فوری" },
]

// lg spans make a zig-zag bento: [1 1 2] [3 4 4] [5 5 6]
const services = [
  { icon: Video, title: "تصویربرداری حرفه‌ای", desc: "پوشش ثابت و متحرک با دوربین، ثبت فضای غرفه، محصولات، جزئیات و تعاملات مهم.", wide: true },
  { icon: Images, title: "عکاسی نامحدود", desc: "ثبت تصاویر متنوع از غرفه، محصولات، مدیران، جلسات و بازدیدکنندگان در روزهای انتخابی." },
  { icon: Clapperboard, title: "محتوای عمودی و افقی", desc: "تصاویر و ویدئوهای متناسب با ریلز، استوری، پست، وب‌سایت و استفاده‌های تبلیغاتی." },
  { icon: Smartphone, title: "استوری و موبایل‌گرافی", desc: "پوشش لحظه‌ای با موبایل‌گرافر و امکان تولید و انتشار روزانه حدود ۵ تا ۱۵ استوری.", wide: true },
  { icon: Drone, title: "تصویربرداری هوایی", desc: "امکان استفاده از DJI Mavic و Avata برای نماهای متفاوت، با توجه به شرایط محیط و مجوزها.", wide: true },
  { icon: Mic, title: "مصاحبه و معرفی محصول", desc: "گفت‌وگو با مدیرعامل، کارشناسان یا مشتریان و تهیه ویدئوهای کوتاه معرفی و تجربه مشتری." },
]

// transition-colors: the magnetic effect moves these with GSAP, a CSS transform transition would fight it.
const ctaClass = "h-12 rounded-full px-6 text-sm font-extrabold transition-colors"
const glowCta = "shadow-[0_10px_30px_-8px] shadow-primary/70"
const h2Class = "font-heading text-[clamp(1.75rem,4.5vw+0.7rem,3rem)] leading-[1.3] font-black text-balance"

function Eyebrow({ children, anim }: { children: React.ReactNode; anim: string }) {
  return (
    <Badge data-anim={anim} variant="secondary" className="h-auto gap-2 rounded-full border border-primary/15 px-3.5 py-2 text-xs font-bold transition-none">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/60 motion-reduce:hidden" />
        <span className="relative size-2 rounded-full bg-primary" />
      </span>
      {children}
    </Badge>
  )
}

// Two crossing ribbons of service names, poster style.
function MarqueeRibbons() {
  const items = (
    <div className="flex shrink-0 items-center gap-6 pe-6 md:gap-10 md:pe-10">
      {services.map((s) => (
        <Fragment key={s.title}>
          <span className="whitespace-nowrap">{s.title}</span>
          <Sparkle className="size-5 shrink-0 fill-current md:size-6" />
        </Fragment>
      ))}
    </div>
  )
  return (
    <div aria-hidden className="relative my-6 h-28 md:my-10 md:h-36">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-2 bg-foreground py-2.5 font-accent text-xl text-background md:py-3.5 md:text-3xl">
        <div className="animate-marquee flex w-max [animation-direction:reverse]">
          {items}
          {items}
        </div>
      </div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-3 bg-linear-to-l from-primary via-violet to-primary py-2.5 font-accent text-xl text-white shadow-[0_20px_50px_-12px] shadow-primary/60 md:py-3.5 md:text-3xl">
        <div className="animate-marquee flex w-max">
          {items}
          {items}
        </div>
      </div>
    </div>
  )
}

// Slowly spinning brand seal on the hero photo.
function SpinBadge() {
  return (
    <a
      href="#portfolio"
      aria-label="مشاهده نمونه‌کارها"
      className="glass group absolute -bottom-7 -start-4 grid size-28 place-items-center rounded-full shadow-xl md:-start-8 md:size-32"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none" style={{ direction: "ltr" }}>
        <defs>
          <path id="seal" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-foreground text-[10px] font-bold">
          <textPath href="#seal" textLength="228" lengthAdjust="spacing">
            GARMENT TEAM • GARMENT TEAM •
          </textPath>
        </text>
      </svg>
      <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110 md:size-12">
        <Play className="size-5 fill-current" />
      </span>
    </a>
  )
}

export default function Home() {
  return (
    // overflow-x-clip here, not on <body>: body overflow is propagated to the viewport as "hidden",
    // which can still be scrolled sideways. clip also keeps the sticky header working.
    <div className="relative isolate overflow-x-clip pb-24 md:pb-[88px]">
      <ViewTracker />
      <Animations />

      {/* Ambient backdrop: grid + aurora glows */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1000px] overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
        <div data-anim="float" className="absolute -top-40 right-[5%] size-[320px] rounded-full bg-primary/25 blur-[110px] md:size-[520px]" />
        <div data-anim="float" className="absolute top-24 left-[0%] size-[260px] rounded-full bg-violet/20 blur-[110px] md:size-[420px]" />
        <div data-anim="float" className="absolute top-[480px] right-[35%] size-[220px] rounded-full bg-cyan/15 blur-[100px] md:size-[320px]" />
      </div>

      <SiteHeader />

      <main>
        <section id="home" className="pt-8 pb-6 md:pt-16 md:pb-10">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div>
              <Eyebrow anim="hero-item">پوشش تخصصی شما در نمایشگاه</Eyebrow>
              <h1 data-anim="hero-title" className="mt-5 mb-4 font-heading text-[clamp(2.5rem,7vw+0.9rem,5.25rem)] leading-[1.2] font-black">
                روایت حرفه‌ای
                <br />
                از حضور <em className="text-gradient not-italic">برند شما</em>
              </h1>
              <p data-anim="hero-item" className="max-w-[560px] text-[15px] leading-loose text-muted-foreground md:text-[17px]">
                ما در گارمنت تیم، لحظات ارزشمند حضور شما در نمایشگاه را با محتوایی حرفه‌ای و خلاقانه به تصویر می‌کشیم؛ تا برندتان دیده شود، بدرخشد و در ذهن‌ها ماندگار بماند.
              </p>
              <div data-anim="hero-item" className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg" data-magnetic className={cn(ctaClass, glowCta, "flex-1 sm:flex-none")}>
                  <a href="#portfolio">
                    مشاهده نمونه‌کارها <ArrowLeft />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" data-magnetic className={cn(ctaClass, "glass flex-1 sm:flex-none")}>
                  <a href="#booking">دریافت مشاوره رایگان</a>
                </Button>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                {features.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    data-anim="hero-item"
                    className="glass flex flex-col items-center gap-2 rounded-2xl px-2 py-3 text-center text-[11px] leading-snug font-bold sm:flex-row sm:rounded-full sm:py-2 sm:ps-2 sm:pe-4 sm:text-start sm:text-[13px]"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-primary to-violet text-white">
                      <Icon className="size-4" />
                    </span>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div aria-hidden className="absolute -inset-6 -z-10 rounded-[48px] bg-linear-to-tr from-primary/35 via-violet/25 to-cyan/25 blur-3xl" />
              <div data-anim="hero-media" className="border-glow rounded-[34px] p-1.5 shadow-2xl shadow-primary/10">
                <div className="overflow-hidden rounded-[28px]">
                  <Image
                    src="/images/hero.jpg"
                    alt="دوربین حرفه‌ای در سالن نمایشگاه"
                    width={583}
                    height={441}
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="aspect-4/3 w-full object-cover lg:aspect-auto lg:h-[480px]"
                  />
                </div>
              </div>
              <SpinBadge />
            </div>
          </div>
        </section>

        <MarqueeRibbons />

        <section id="portfolio" className="py-8 md:py-12">
          <div className="wrap">
            <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between md:gap-5">
              <div>
                <Eyebrow anim="reveal">نمونه‌کارهای تصویری گارمنت</Eyebrow>
                <h2 data-anim="split" className={cn("mt-3", h2Class)}>تصاویر و ویدیوها، در یک نگاه</h2>
                <p data-anim="reveal" className="mt-2 max-w-[540px] text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                  ویدیوهای افقی و عمودی به‌صورت پازلی؛ عکس‌ها در گالری کشویی با قابلیت افزودن یا حذف تصاویر.
                </p>
              </div>
              <div data-anim="reveal">
                <Button asChild size="lg" variant="outline" data-magnetic className={cn(ctaClass, "glass w-full md:w-auto")}>
                  <a href="#booking">
                    درخواست پوشش نمایشگاه <ArrowLeft />
                  </a>
                </Button>
              </div>
            </div>
            <Portfolio />
          </div>
        </section>

        <section id="services" className="py-8 md:py-12">
          <div className="wrap">
            <div className="mb-6 md:mb-8">
              <h2 data-anim="split" className={h2Class}>یک تیم، تمام نیاز های محتوایی شما</h2>
              <p data-anim="reveal" className="mt-2 max-w-[540px] text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                خدمات به همان ترتیب و توضیحاتی که خواسته بودی در این بخش قرار گرفته‌اند.
              </p>
            </div>
            <div data-anim="stagger" className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
              {services.map(({ icon: Icon, title, desc, wide }, i) => (
                <Card
                  key={title}
                  data-spotlight
                  className={cn(
                    "glass spotlight gap-0 rounded-[28px] py-6 ring-0 transition-[border-color,box-shadow] [--card-spacing:--spacing(6)] hover:border-primary/30 hover:shadow-[0_20px_50px_-20px] hover:shadow-primary/40",
                    wide && "lg:col-span-2"
                  )}
                >
                  <CardHeader className="gap-0">
                    <div className="flex items-start justify-between">
                      <span data-anim-icon className="grid size-13 place-items-center rounded-2xl bg-linear-to-br from-primary to-violet text-white shadow-lg shadow-primary/30">
                        <Icon className="size-6" />
                      </span>
                      <span aria-hidden className="font-accent text-5xl leading-none text-foreground/[.07] md:text-6xl">
                        {(i + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}
                      </span>
                    </div>
                    <CardTitle className="mt-6 text-lg leading-normal font-extrabold md:text-xl">{title}</CardTitle>
                    <CardDescription className="mt-2 text-[13.5px] leading-loose md:text-sm">{desc}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <p data-anim="reveal" className="mt-5 text-xs leading-relaxed text-muted-foreground">
              * نوع، تعداد و زمان تحویل خروجی‌های تدوین‌شده در زمان نهایی‌کردن سفارش مشخص می‌شود. انتشار مستقیم در پیج مشتری نیز با هماهنگی قابل تعریف است.
            </p>
          </div>
        </section>

        <section id="booking" className="py-8 md:py-12">
          <div className="wrap grid items-start gap-4 md:gap-6 lg:grid-cols-[.9fr_1.1fr]">
            <div
              data-anim="from-start"
              className="border-glow relative isolate overflow-hidden rounded-[32px] p-6 text-white shadow-2xl shadow-primary/20 [--fill:linear-gradient(140deg,#0c163b,#14246b)] md:p-8 lg:sticky lg:top-[110px]"
            >
              <div data-anim="float" className="pointer-events-none absolute -top-16 -left-16 -z-10 size-56 rounded-full bg-primary/50 blur-3xl" />
              <div data-anim="float" className="pointer-events-none absolute -right-20 -bottom-20 -z-10 size-48 rounded-full bg-violet/40 blur-3xl" />
              <div className="bg-grid absolute inset-0 -z-10 opacity-40 [--grid-line:oklch(1_0_0/6%)] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                  <Gift className="size-5" />
                </span>
                <Badge className="rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold text-white">هدیه رزرو زودهنگام</Badge>
              </div>
              <h3 className="mt-5 mb-3 font-heading text-[clamp(1.6rem,3vw+0.9rem,2.25rem)] leading-[1.35] font-black text-balance">قبل از شروع نمایشگاه دیده شوید.</h3>
              <p className="text-sm leading-relaxed text-[#dbe3ff]">با قطعی‌کردن زودهنگام رزرو، از دو خدمت ویژه بهره‌مند شوید:</p>
              <ul className="mt-5 space-y-3 text-sm text-white">
                {["کلیپ دعوت به بازدید از غرفه، رایگان", "تصویربرداری از غرفه در مرحله آماده‌سازی، رایگان"].map((t) => (
                  <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/[.06] p-3 ring-1 ring-white/10">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-linear-to-br from-primary to-cyan">
                      <Check className="size-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <small className="mt-5 block text-[#c7d2ff]">ارائه هدایا پس از تأیید شرایط و ظرفیت رزرو.</small>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer id="contact" className="pt-8 pb-3 md:pt-12">
        <div data-anim="reveal" className="wrap glass relative isolate overflow-hidden rounded-[32px] p-6 md:p-10">
          <div aria-hidden className="pointer-events-none absolute -bottom-8 -left-4 -z-10 font-accent text-[clamp(4rem,14vw,10rem)] leading-none whitespace-nowrap text-foreground/[.04]">
            GARMENT
          </div>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <Logo className="h-16 md:h-20" />
              <p className="max-w-sm text-[13px] leading-relaxed text-muted-foreground">پوشش تخصصی شما در نمایشگاه با تمرکز بر تولید محتوای حرفه‌ای و روایت برند.</p>
            </div>
            <nav className="grid grid-cols-2 gap-2 text-[13px] font-bold sm:flex sm:flex-wrap">
              {[
                ["#portfolio", "نمونه‌کارها"],
                ["#services", "خدمات"],
                ["#booking", "درخواست مشاوره"],
                [TEL, "تماس مستقیم"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="rounded-full border bg-background/40 px-4 py-2.5 text-center transition-colors hover:border-primary/40 hover:text-primary">
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <Separator className="my-5" />
          <div className="text-[11px] text-muted-foreground">© GARMENT TEAM — تمامی حقوق محفوظ است.</div>
        </div>
      </footer>

      <div
        data-anim="dock"
        // Centered with margins, not translate: GSAP resets the CSS translate property when it animates.
        className="glass fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-between gap-2 rounded-full p-1.5 shadow-[0_12px_40px_rgba(12,22,59,.16)] md:inset-x-0 md:bottom-4 md:mx-auto md:w-[min(760px,calc(100%-2rem))] md:p-2 dark:shadow-[0_12px_40px_rgba(0,0,0,.5)]"
      >
        <div className="hidden px-4 py-2.5 text-xs font-black whitespace-nowrap sm:block">
          شماره تماس: <span dir="ltr">{PHONE_DISPLAY}</span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-1.5 sm:flex sm:flex-none sm:gap-2">
          <Button asChild className="h-11 rounded-full bg-deep px-4 text-xs font-extrabold hover:bg-deep/90 sm:h-10 dark:bg-primary dark:hover:bg-primary/90">
            <a href={TEL} aria-label={`تماس با ${PHONE_DISPLAY}`}>
              <Phone /> تماس
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-0 bg-[#ecf8f0] px-4 text-xs font-extrabold text-[#145b2c] hover:bg-[#dcf2e4] hover:text-[#145b2c] sm:h-10 dark:bg-emerald-400/15 dark:text-emerald-300 dark:hover:bg-emerald-400/25 dark:hover:text-emerald-200"
          >
            <a href={WHATSAPP} target="_blank" rel="noopener">
              <MessageCircle /> واتساپ
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-0 bg-[#ebf3ff] px-4 text-xs font-extrabold text-[#0b4daa] hover:bg-[#dbe9ff] hover:text-[#0b4daa] sm:h-10 dark:bg-sky-400/15 dark:text-sky-300 dark:hover:bg-sky-400/25 dark:hover:text-sky-200"
          >
            <a href={TELEGRAM} target="_blank" rel="noopener">
              <Send /> تلگرام
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

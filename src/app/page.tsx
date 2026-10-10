import Image from "next/image"
import { ArrowLeft, Camera, Clapperboard, Drone, Images, MessageCircle, Mic, Phone, Send, Smartphone, Users, Video, Zap } from "lucide-react"

import { Animations } from "@/components/animations"
import { BookingForm } from "@/components/booking-form"
import { Portfolio } from "@/components/portfolio"
import { SiteHeader } from "@/components/site-header"
import { ViewTracker } from "@/components/view-tracker"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const PHONE_DISPLAY = "09015550194"
const TEL = "tel:+989015550194"
const WHATSAPP = "https://wa.me/989015550194"
const TELEGRAM = "https://t.me/+989015550194"

const features = [
  { icon: Users, label: "تیم حرفه‌ای و با تجربه" },
  { icon: Camera, label: "تجهیزات کامل و به روز" },
  { icon: Zap, label: "تحویل باکیفیت و فوری" },
]

const services = [
  { icon: Video, title: "تصویربرداری حرفه‌ای", desc: "پوشش ثابت و متحرک با دوربین، ثبت فضای غرفه، محصولات، جزئیات و تعاملات مهم." },
  { icon: Images, title: "عکاسی نامحدود", desc: "ثبت تصاویر متنوع از غرفه، محصولات، مدیران، جلسات و بازدیدکنندگان در روزهای انتخابی." },
  { icon: Clapperboard, title: "محتوای عمودی و افقی", desc: "تصاویر و ویدئوهای متناسب با ریلز، استوری، پست، وب‌سایت و استفاده‌های تبلیغاتی." },
  { icon: Smartphone, title: "استوری و موبایل‌گرافی", desc: "پوشش لحظه‌ای با موبایل‌گرافر و امکان تولید و انتشار روزانه حدود ۵ تا ۱۵ استوری." },
  { icon: Drone, title: "تصویربرداری هوایی", desc: "امکان استفاده از DJI Mavic و Avata برای نماهای متفاوت، با توجه به شرایط محیط و مجوزها." },
  { icon: Mic, title: "مصاحبه و معرفی محصول", desc: "گفت‌وگو با مدیرعامل، کارشناسان یا مشتریان و تهیه ویدئوهای کوتاه معرفی و تجربه مشتری." },
]

// transition-colors: the magnetic effect moves these with GSAP, a CSS transform transition would fight it.
const ctaClass = "h-12 rounded-xl px-5 text-sm font-extrabold transition-colors md:h-11 md:text-[13px]"
const h2Class = "text-[clamp(1.6rem,4.5vw+0.6rem,2.75rem)] leading-[1.35] font-bold tracking-[-1px]"

function Eyebrow({ children, anim }: { children: React.ReactNode; anim: string }) {
  return (
    <Badge data-anim={anim} variant="secondary" className="h-auto gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition-none">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/60 motion-reduce:hidden" />
        <span className="relative size-2 rounded-full bg-primary" />
      </span>
      {children}
    </Badge>
  )
}

export default function Home() {
  return (
    // overflow-x-clip here, not on <body>: body overflow is propagated to the viewport as "hidden",
    // which can still be scrolled sideways. clip also keeps the sticky header working.
    <div className="overflow-x-clip pb-24 md:pb-[88px]">
      <ViewTracker />
      <Animations />
      <SiteHeader />

      <main>
        <section id="home" className="pt-6 pb-5 md:pt-[42px] md:pb-[22px]">
          <div className="wrap grid items-center gap-7 lg:grid-cols-[1.02fr_.98fr] lg:gap-[34px]">
            <div>
              <Eyebrow anim="hero-item">پوشش تخصصی شما در نمایشگاه</Eyebrow>
              <h1
                data-anim="hero-title"
                className="mt-4 mb-3 text-[clamp(2.1rem,6.5vw+1rem,4.5rem)] leading-[1.25] font-black tracking-[-1.7px] md:mt-[18px]"
              >
                روایت حرفه‌ای
                <br />
                از حضور <em className="text-primary not-italic">برند شما</em>
              </h1>
              <p data-anim="hero-item" className="max-w-[560px] text-[15px] text-muted-foreground md:text-base">
                ما در گارمنت تیم، لحظات ارزشمند حضور شما در نمایشگاه را با محتوایی حرفه‌ای و خلاقانه به تصویر می‌کشیم؛ تا برندتان دیده شود، بدرخشد و در ذهن‌ها ماندگار بماند.
              </p>
              <div data-anim="hero-item" className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" data-magnetic className={`${ctaClass} flex-1 sm:flex-none`}>
                  <a href="#portfolio">
                    مشاهده نمونه‌کارها <ArrowLeft />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" data-magnetic className={`${ctaClass} flex-1 sm:flex-none`}>
                  <a href="#booking">دریافت مشاوره رایگان</a>
                </Button>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-4 md:mt-7">
                {features.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    data-anim="hero-item"
                    className="flex flex-col items-center gap-2 rounded-2xl border bg-white px-2 py-3 text-center text-[11px] leading-snug font-bold shadow-soft sm:flex-row sm:px-4 sm:py-3.5 sm:text-start sm:text-[13px]"
                  >
                    <span className="grid size-[34px] shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <Icon className="size-[18px]" />
                    </span>
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div data-anim="hero-media" className="overflow-hidden rounded-[30px] border bg-muted shadow-soft">
              <Image
                src="/images/hero.jpg"
                alt="دوربین حرفه‌ای در سالن نمایشگاه"
                width={583}
                height={441}
                fetchPriority="high"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="aspect-4/3 w-full object-cover sm:aspect-auto sm:h-[400px] lg:h-[470px]"
              />
            </div>
          </div>
        </section>

        <section id="portfolio" className="pt-8 pb-6 md:pt-[38px] md:pb-[26px]">
          <div className="wrap">
            <div className="mb-[18px] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-5">
              <div>
                <Eyebrow anim="reveal">نمونه‌کارهای تصویری گارمنت</Eyebrow>
                <h2 data-anim="split" className={`mt-2 ${h2Class}`}>تصاویر و ویدیوها، در یک نگاه</h2>
                <p data-anim="reveal" className="mt-2 max-w-[540px] text-sm text-muted-foreground">
                  ویدیوهای افقی و عمودی به‌صورت پازلی؛ عکس‌ها در گالری کشویی با قابلیت افزودن یا حذف تصاویر.
                </p>
              </div>
              <div data-anim="reveal">
                <Button asChild size="lg" variant="outline" data-magnetic className={`${ctaClass} w-full md:w-auto`}>
                  <a href="#booking">
                    درخواست پوشش نمایشگاه <ArrowLeft />
                  </a>
                </Button>
              </div>
            </div>
            <Portfolio />
          </div>
        </section>

        <section id="services" className="py-6 md:py-[26px]">
          <div className="wrap">
            <div className="rounded-[30px] border bg-muted p-4 shadow-soft md:p-7">
              <div className="mb-[18px]">
                <h2 data-anim="split" className={h2Class}>یک تیم، تمام نیاز های محتوایی شما</h2>
                <p data-anim="reveal" className="mt-2 max-w-[540px] text-sm text-muted-foreground">
                  خدمات به همان ترتیب و توضیحاتی که خواسته بودی در این بخش قرار گرفته‌اند.
                </p>
              </div>
              <div data-anim="stagger" className="grid gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
                {services.map(({ icon: Icon, title, desc }) => (
                  <Card
                    key={title}
                    className="gap-2 rounded-[22px] py-[18px] shadow-[0_8px_20px_rgba(23,32,70,.04)] ring-border transition-shadow [--card-spacing:18px] hover:shadow-soft sm:py-[22px] sm:[--card-spacing:22px]"
                  >
                    <CardHeader className="flex flex-row items-center gap-3 sm:flex-col sm:items-start">
                      <span data-anim-icon className="grid size-11 shrink-0 place-items-center rounded-[15px] bg-secondary text-primary sm:size-[46px]">
                        <Icon className="size-5" />
                      </span>
                      <CardTitle className="text-[17px] leading-normal font-bold sm:text-lg">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-[13px] leading-loose">{desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p data-anim="reveal" className="mt-4 text-xs leading-relaxed text-muted-foreground">
                * نوع، تعداد و زمان تحویل خروجی‌های تدوین‌شده در زمان نهایی‌کردن سفارش مشخص می‌شود. انتشار مستقیم در پیج مشتری نیز با هماهنگی قابل تعریف است.
              </p>
            </div>
          </div>
        </section>

        <section id="booking" className="py-6 md:py-[26px]">
          <div className="wrap grid items-start gap-4 md:gap-[22px] lg:grid-cols-[.9fr_1.1fr]">
            <div
              data-anim="from-start"
              className="relative isolate overflow-hidden rounded-[28px] bg-linear-135 from-deep to-[#122464] p-5 text-white shadow-soft md:p-[26px] lg:sticky lg:top-[102px]"
            >
              <div data-anim="float" className="pointer-events-none absolute -top-16 -left-16 -z-10 size-56 rounded-full bg-primary/50 blur-3xl" />
              <div data-anim="float" className="pointer-events-none absolute -right-20 -bottom-20 -z-10 size-48 rounded-full bg-[#5b82ff]/30 blur-3xl" />
              <Badge className="rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold text-white">هدیه رزرو زودهنگام</Badge>
              <h3 className="mt-3 mb-2 text-[clamp(1.5rem,3vw+0.8rem,1.95rem)] leading-[1.45] font-bold">قبل از شروع نمایشگاه دیده شوید.</h3>
              <p className="text-sm text-[#dbe3ff]">با قطعی‌کردن زودهنگام رزرو، از دو خدمت ویژه بهره‌مند شوید:</p>
              <ul className="mt-3.5 list-disc ps-[18px] text-sm text-[#dbe3ff]">
                <li>کلیپ دعوت به بازدید از غرفه، رایگان</li>
                <li>تصویربرداری از غرفه در مرحله آماده‌سازی، رایگان</li>
              </ul>
              <small className="mt-4 block text-[#c7d2ff]">ارائه هدایا پس از تأیید شرایط و ظرفیت رزرو.</small>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer id="contact" className="pt-5 pb-2 md:pt-[22px]">
        <div data-anim="reveal" className="wrap rounded-3xl border bg-muted p-5 md:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <Image src="/images/logo.jpg" alt="گارمنت تیم" width={102} height={125} className="w-20 sm:w-[102px]" />
              <p className="mt-1.5 text-[13px] text-muted-foreground">پوشش تخصصی شما در نمایشگاه با تمرکز بر تولید محتوای حرفه‌ای و روایت برند.</p>
            </div>
            <nav className="grid grid-cols-2 gap-x-[18px] gap-y-1 text-[13px] font-bold sm:flex sm:flex-wrap">
              <a href="#portfolio" className="py-2 hover:text-primary">نمونه‌کارها</a>
              <a href="#services" className="py-2 hover:text-primary">خدمات</a>
              <a href="#booking" className="py-2 hover:text-primary">درخواست مشاوره</a>
              <a href={TEL} className="py-2 hover:text-primary">تماس مستقیم</a>
            </nav>
          </div>
          <div className="mt-3.5 border-t pt-3.5 text-[11px] text-muted-foreground">© GARMENT TEAM — تمامی حقوق محفوظ است.</div>
        </div>
      </footer>

      <div
        data-anim="dock"
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-between gap-2 rounded-full border bg-white/90 p-1.5 shadow-[0_12px_32px_rgba(12,22,59,.14)] backdrop-blur-lg md:inset-x-3.5 md:bottom-3.5 md:p-[7px]"
      >
        <div className="hidden px-3.5 py-2.5 text-xs font-black whitespace-nowrap sm:block">شماره تماس: {PHONE_DISPLAY}</div>
        <div className="grid flex-1 grid-cols-3 gap-1.5 sm:flex sm:flex-none sm:gap-2">
          <Button asChild className="h-11 rounded-full bg-deep px-3.5 text-xs font-extrabold hover:bg-deep/90 sm:h-10">
            <a href={TEL} aria-label={`تماس با ${PHONE_DISPLAY}`}>
              <Phone /> تماس
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11 rounded-full border-0 bg-[#ecf8f0] px-3.5 text-xs font-extrabold text-[#145b2c] hover:bg-[#dcf2e4] hover:text-[#145b2c] sm:h-10">
            <a href={WHATSAPP} target="_blank" rel="noopener">
              <MessageCircle /> واتساپ
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11 rounded-full border-0 bg-[#ebf3ff] px-3.5 text-xs font-extrabold text-[#0b4daa] hover:bg-[#dbe9ff] hover:text-[#0b4daa] sm:h-10">
            <a href={TELEGRAM} target="_blank" rel="noopener">
              <Send /> تلگرام
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

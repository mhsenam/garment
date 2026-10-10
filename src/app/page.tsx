import Image from "next/image"
import { ArrowLeft, Camera, Clapperboard, Drone, Images, MessageCircle, Mic, Phone, Send, Smartphone, Users, Video, Zap } from "lucide-react"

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

const ctaClass = "h-11 rounded-xl px-5 text-[13px] font-extrabold transition-transform hover:-translate-y-0.5"

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Badge variant="secondary" className="h-auto gap-2 rounded-full px-3.5 py-2 text-xs font-bold">
      <span className="size-1.5 rounded-full bg-primary" />
      {children}
    </Badge>
  )
}

export default function Home() {
  return (
    <div className="pb-[115px] md:pb-[88px]">
      <ViewTracker />
      <SiteHeader />

      <main>
        <section id="home" className="pt-7 pb-[18px] md:pt-[42px] md:pb-[22px]">
          <div className="wrap grid items-center gap-[34px] lg:grid-cols-[1.02fr_.98fr]">
            <div>
              <Eyebrow>پوشش تخصصی شما در نمایشگاه</Eyebrow>
              <h1 className="mt-[18px] mb-3 text-[38px] leading-[1.25] font-black tracking-[-1.7px] md:text-[clamp(40px,5vw,72px)]">
                روایت حرفه‌ای
                <br />
                از حضور <em className="text-primary not-italic">برند شما</em>
              </h1>
              <p className="max-w-[560px] text-sm text-muted-foreground md:text-base">
                ما در گارمنت تیم، لحظات ارزشمند حضور شما در نمایشگاه را با محتوایی حرفه‌ای و خلاقانه به تصویر می‌کشیم؛ تا برندتان دیده شود، بدرخشد و در ذهن‌ها ماندگار بماند.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className={ctaClass}>
                  <a href="#portfolio">
                    مشاهده نمونه‌کارها <ArrowLeft />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className={ctaClass}>
                  <a href="#booking">دریافت مشاوره رایگان</a>
                </Button>
              </div>
              <div className="mt-7 grid gap-2.5 md:flex md:flex-wrap md:gap-4">
                {features.map(({ icon: Icon, label }) => (
                  <span key={label} className="flex items-center gap-2.5 rounded-2xl border bg-white px-4 py-3.5 text-[13px] font-bold shadow-soft">
                    <span className="grid size-[34px] place-items-center rounded-xl bg-secondary text-primary">
                      <Icon className="size-[18px]" />
                    </span>
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <Image
              src="/images/hero.jpg"
              alt="دوربین حرفه‌ای در سالن نمایشگاه"
              width={583}
              height={441}
              preload
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-[300px] w-full rounded-[30px] border bg-muted object-cover shadow-soft md:h-[470px]"
            />
          </div>
        </section>

        <section id="portfolio" className="pt-[38px] pb-[26px]">
          <div className="wrap">
            <div className="mb-[18px] flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>نمونه‌کارهای تصویری گارمنت</Eyebrow>
                <h2 className="mt-2 text-[clamp(28px,3vw,44px)] leading-[1.35] font-bold tracking-[-1px]">تصاویر و ویدیوها، در یک نگاه</h2>
                <p className="mt-2 max-w-[540px] text-sm text-muted-foreground">
                  ویدیوهای افقی و عمودی به‌صورت پازلی؛ عکس‌ها در گالری کشویی با قابلیت افزودن یا حذف تصاویر.
                </p>
              </div>
              <Button asChild size="lg" variant="outline" className={`${ctaClass} self-start md:self-auto`}>
                <a href="#booking">
                  درخواست پوشش نمایشگاه <ArrowLeft />
                </a>
              </Button>
            </div>
            <Portfolio />
          </div>
        </section>

        <section id="services" className="py-[26px]">
          <div className="wrap">
            <div className="rounded-[30px] border bg-muted p-4 shadow-soft md:p-7">
              <div className="mb-[18px]">
                <h2 className="text-[clamp(28px,3vw,44px)] leading-[1.35] font-bold tracking-[-1px]">یک تیم، تمام نیاز های محتوایی شما</h2>
                <p className="mt-2 max-w-[540px] text-sm text-muted-foreground">
                  خدمات به همان ترتیب و توضیحاتی که خواسته بودی در این بخش قرار گرفته‌اند.
                </p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {services.map(({ icon: Icon, title, desc }) => (
                  <Card key={title} className="gap-2 rounded-[22px] py-[22px] shadow-[0_8px_20px_rgba(23,32,70,.04)] ring-border [--card-spacing:22px]">
                    <CardHeader className="gap-3">
                      <span className="grid size-[46px] place-items-center rounded-[15px] bg-secondary text-primary">
                        <Icon className="size-5" />
                      </span>
                      <CardTitle className="text-lg leading-normal font-bold">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-[13px] leading-loose">{desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                * نوع، تعداد و زمان تحویل خروجی‌های تدوین‌شده در زمان نهایی‌کردن سفارش مشخص می‌شود. انتشار مستقیم در پیج مشتری نیز با هماهنگی قابل تعریف است.
              </p>
            </div>
          </div>
        </section>

        <section id="booking" className="py-[26px]">
          <div className="wrap grid items-start gap-[22px] lg:grid-cols-[.9fr_1.1fr]">
            <div className="rounded-[28px] bg-linear-135 from-deep to-[#122464] p-[26px] text-white shadow-soft lg:sticky lg:top-[102px]">
              <Badge className="rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold text-white">هدیه رزرو زودهنگام</Badge>
              <h3 className="mt-3 mb-2 text-[31px] leading-[1.45] font-bold">قبل از شروع نمایشگاه دیده شوید.</h3>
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

      <footer id="contact" className="pt-[22px] pb-2">
        <div className="wrap rounded-3xl border bg-muted p-6">
          <div className="flex flex-wrap items-center justify-between gap-[18px]">
            <div>
              <Image src="/images/logo.jpg" alt="گارمنت تیم" width={102} height={125} className="w-[102px]" />
              <p className="mt-1.5 text-[13px] text-muted-foreground">پوشش تخصصی شما در نمایشگاه با تمرکز بر تولید محتوای حرفه‌ای و روایت برند.</p>
            </div>
            <nav className="flex flex-wrap gap-[18px] text-[13px] font-bold">
              <a href="#portfolio" className="hover:text-primary">نمونه‌کارها</a>
              <a href="#services" className="hover:text-primary">خدمات</a>
              <a href="#booking" className="hover:text-primary">درخواست مشاوره</a>
              <a href={TEL} className="hover:text-primary">تماس مستقیم</a>
            </nav>
          </div>
          <div className="mt-3.5 border-t pt-3.5 text-[11px] text-muted-foreground">© GARMENT TEAM — تمامی حقوق محفوظ است.</div>
        </div>
      </footer>

      <div className="fixed inset-x-3.5 bottom-3.5 z-40 flex flex-col items-stretch justify-between gap-2 rounded-[20px] border bg-white/95 p-[7px] shadow-[0_12px_32px_rgba(12,22,59,.12)] backdrop-blur-lg md:flex-row md:items-center md:rounded-full">
        <div className="px-3.5 py-2.5 text-xs font-black whitespace-nowrap">شماره تماس: {PHONE_DISPLAY}</div>
        <div className="grid grid-cols-3 gap-2 md:flex">
          <Button asChild className="h-10 rounded-full bg-deep px-3.5 text-xs font-extrabold hover:bg-deep/90">
            <a href={TEL}>
              <Phone /> تماس
            </a>
          </Button>
          <Button asChild variant="outline" className="h-10 rounded-full bg-[#ecf8f0] px-3.5 text-xs font-extrabold text-[#145b2c] hover:bg-[#dcf2e4] hover:text-[#145b2c]">
            <a href={WHATSAPP} target="_blank" rel="noopener">
              <MessageCircle /> واتساپ
            </a>
          </Button>
          <Button asChild variant="outline" className="h-10 rounded-full bg-[#ebf3ff] px-3.5 text-xs font-extrabold text-[#0b4daa] hover:bg-[#dbe9ff] hover:text-[#0b4daa]">
            <a href={TELEGRAM} target="_blank" rel="noopener">
              <Send /> تلگرام
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

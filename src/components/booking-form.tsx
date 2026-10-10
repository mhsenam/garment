"use client"

import { useRef, useState } from "react"
import { ArrowLeft, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const WHATSAPP = "989015550194"
const DAYS = ["۱ روز", "۲ روز", "۳ روز", "۴ روز"]
const SERVICES = [
  "تصویر برداری و عکاسی ثابت",
  "تصویر برداری و عکاسی غیر ثابت",
  "موبایل گرافر برای استوری",
  "تصویر برداری هوایی",
  "مصاحبه اختصاصی",
  "عکاس ثابت جداگانه",
]
const CLIPS = ["هنوز مشخص نیست", "۱ کلیپ", "۲ کلیپ", "۳ کلیپ", "۴ کلیپ", "۵ کلیپ", "بیش از ۵ کلیپ"]
const CONTACTS = ["واتساپ", "تلگرام", "تماس تلفنی"]

const fieldLabel = "mb-2 block text-[13px] font-extrabold leading-relaxed"
// 16px text on phones: iOS zooms the page when focusing smaller inputs.
const control = "h-auto min-h-12 w-full rounded-[14px] bg-white px-3.5 py-3 text-base focus-visible:border-primary md:text-sm"

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Clipboard API is unavailable on plain http; fall back to the legacy path.
    const ta = document.createElement("textarea")
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand("copy")
    ta.remove()
  }
}

export function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [days, setDays] = useState("۴ روز")
  const [services, setServices] = useState<string[]>([SERVICES[0]])
  const [clips, setClips] = useState(CLIPS[0])
  const [contact, setContact] = useState(CONTACTS[0])
  const [msg, setMsg] = useState("پس از تکمیل فرم، متن درخواست شما به‌صورت خودکار آماده می‌شود.")

  function buildText() {
    const fd = new FormData(formRef.current!)
    const get = (k: string) => String(fd.get(k) ?? "").trim() || "—"
    return `سلام، برای خدمات گارمنت تیم درخواست مشاوره دارم.

نام: ${get("name")}
شماره تماس: ${get("phone")}
شرکت / برند: ${get("company")}
مدت پوشش: ${days}
خدمات مورد نیاز:
${services.length ? services.map((s) => "• " + s).join("\n") : "• هنوز انتخاب نشده"}
تعداد کلیپ‌های تدوین‌شده: ${clips}
راه ارتباطی ترجیحی: ${contact}
توضیحات: ${get("details")}`
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const text = buildText()
    await copyText(text)
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener")
    setMsg("درخواست شما آماده شد و پنجره واتساپ باز شد.")
  }

  async function onCopy() {
    if (!formRef.current!.reportValidity()) return
    await copyText(buildText())
    setMsg("متن درخواست کپی شد.")
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} data-anim="from-end" className="rounded-[28px] border bg-white p-4 shadow-soft sm:p-5 md:p-7">
      <h2 className="mb-1.5 text-[clamp(1.5rem,3vw+0.9rem,2.125rem)] leading-snug font-bold">فرم درخواست مشاوره</h2>
      <p className="mb-[18px] text-sm text-muted-foreground">
        جزئیات موردنیاز را وارد کنید تا خلاصه درخواست برای ارسال در واتساپ آماده شود.
      </p>

      <span className={fieldLabel}>چند روز پوشش نیاز دارید؟</span>
      <RadioGroup value={days} onValueChange={setDays} className="mb-[18px] grid-cols-4 gap-2 sm:gap-2.5" aria-label="چند روز پوشش نیاز دارید؟">
        {DAYS.map((d) => (
          <Label
            key={d}
            className="min-h-12 cursor-pointer justify-center rounded-[14px] border bg-white px-1 py-3 text-[13px] font-bold transition-[background-color,color,border-color,transform] active:scale-95 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <RadioGroupItem value={d} className="sr-only" />
            {d}
          </Label>
        ))}
      </RadioGroup>

      <span className={fieldLabel}>خدمات مورد نیاز را انتخاب کنید</span>
      <div className="mb-[18px] grid gap-2.5 sm:grid-cols-2">
        {SERVICES.map((s) => (
          <Label
            key={s}
            className="min-h-12 cursor-pointer items-start gap-2.5 rounded-2xl border bg-muted p-3.5 text-sm leading-[1.7] font-normal transition-colors md:text-[13px] has-[[data-state=checked]]:border-primary/40 has-[[data-state=checked]]:bg-secondary"
          >
            <Checkbox
              className="mt-0.5 bg-white"
              checked={services.includes(s)}
              onCheckedChange={(on) => setServices((prev) => SERVICES.filter((x) => (x === s ? on === true : prev.includes(x))))}
            />
            {s}
          </Label>
        ))}
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        <div>
          <Label htmlFor="clips" className={fieldLabel}>
            تعداد کلیپ هایی که میخواد تدوین بشه و تحویل داده بشه
          </Label>
          <Select value={clips} onValueChange={setClips}>
            <SelectTrigger id="clips" className={control}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CLIPS.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="contact" className={fieldLabel}>راه ارتباطی ترجیحی</Label>
          <Select value={contact} onValueChange={setContact}>
            <SelectTrigger id="contact" className={control}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONTACTS.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="name" className={fieldLabel}>نام و نام خانوادگی *</Label>
          <Input id="name" name="name" placeholder="نام شما" required className={control} />
        </div>
        <div>
          <Label htmlFor="phone" className={fieldLabel}>شماره تماس *</Label>
          <Input id="phone" name="phone" type="tel" placeholder="09015550194" required className={control} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="company" className={fieldLabel}>نام شرکت / برند</Label>
          <Input id="company" name="company" placeholder="نام مجموعه" className={control} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="details" className={fieldLabel}>توضیحات تکمیلی</Label>
          <Textarea
            id="details"
            name="details"
            placeholder="مثلاً نام نمایشگاه، نوع محصولات، تاریخ حضور و خواسته‌های خاص..."
            className={`${control} min-h-[95px]`}
          />
        </div>
      </div>

      <div className="mt-2.5 mb-[18px] flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-dashed border-[#b8caf8] bg-secondary px-4 py-3.5">
        <strong className="text-sm">
          {/* A middle dot next to a Persian digit reads as "۰", so use a divider instead. */}
          {days} پوشش
          <span aria-hidden className="mx-2 inline-block h-3.5 w-px bg-primary/30 align-middle" />
          {services.length.toLocaleString("fa-IR")} خدمت انتخاب‌شده
        </strong>
        <span className="text-xs text-muted-foreground">ارسال درخواست از طریق واتساپ همین شماره انجام می‌شود.</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button type="submit" size="lg" data-magnetic className="h-12 rounded-xl px-5 text-sm font-extrabold transition-colors md:h-11">
          ارسال درخواست در واتساپ <ArrowLeft />
        </Button>
        <Button type="button" variant="outline" size="lg" data-magnetic className="h-12 rounded-xl px-5 text-sm font-extrabold transition-colors md:h-11" onClick={onCopy}>
          <Copy /> کپی متن درخواست
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">{msg}</p>
    </form>
  )
}

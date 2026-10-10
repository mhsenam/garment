"use client"

import { useRef, useState } from "react"
import { ArrowLeft, Building2, Clapperboard, Copy, MessagesSquare, Phone, Sparkles, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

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

const fieldLabel = "text-[13px] leading-relaxed font-extrabold"
// 16px text on phones: iOS zooms the page when focusing smaller inputs.
const control = "h-auto min-h-12 w-full rounded-2xl bg-background/50 px-3.5 py-3 text-base focus-visible:border-primary md:text-sm dark:bg-input/20"
const group = "h-12 rounded-2xl bg-background/50 dark:bg-input/20"
const groupInput = "h-full text-base md:text-sm"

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
    <form ref={formRef} onSubmit={onSubmit} data-anim="from-end" className="glass rounded-[32px] p-4 shadow-soft sm:p-6 md:p-8">
      <h2 className="mb-1.5 font-heading text-[clamp(1.6rem,3vw+0.9rem,2.25rem)] leading-snug font-black">فرم درخواست مشاوره</h2>
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
        جزئیات موردنیاز را وارد کنید تا خلاصه درخواست برای ارسال در واتساپ آماده شود.
      </p>

      <FieldGroup className="gap-6">
        <FieldSet className="gap-3">
          <FieldLegend variant="label" className={fieldLabel}>چند روز پوشش نیاز دارید؟</FieldLegend>
          <ToggleGroup
            type="single"
            variant="outline"
            value={days}
            // Radix lets a single toggle group be emptied; keep one choice selected.
            onValueChange={(v) => v && setDays(v)}
            className="grid w-full grid-cols-4"
          >
            {DAYS.map((d) => (
              <ToggleGroupItem
                key={d}
                value={d}
                className="h-12 w-full rounded-2xl bg-background/50 text-[13px] font-bold data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-[0_8px_20px_-6px] data-[state=on]:shadow-primary/60"
              >
                {d}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>

        <FieldSet className="gap-3">
          <FieldLegend variant="label" className={fieldLabel}>خدمات مورد نیاز را انتخاب کنید</FieldLegend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <Label
                key={s}
                className="min-h-12 cursor-pointer items-start gap-2.5 rounded-2xl border bg-background/50 p-3.5 text-sm leading-[1.7] font-normal transition-colors hover:border-primary/30 has-[[data-state=checked]]:border-primary/50 has-[[data-state=checked]]:bg-secondary md:text-[13px]"
              >
                <Checkbox
                  className="mt-0.5"
                  checked={services.includes(s)}
                  onCheckedChange={(on) => setServices((prev) => SERVICES.filter((x) => (x === s ? on === true : prev.includes(x))))}
                />
                {s}
              </Label>
            ))}
          </div>
        </FieldSet>

        <div className="grid gap-5 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="clips" className={fieldLabel}>تعداد کلیپ هایی که میخواد تدوین بشه و تحویل داده بشه</FieldLabel>
            <Select value={clips} onValueChange={setClips}>
              <SelectTrigger id="clips" className={cn(control, "mt-auto justify-start [&>svg:last-child]:ms-auto")}>
                <Clapperboard className="text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CLIPS.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="contact" className={fieldLabel}>راه ارتباطی ترجیحی</FieldLabel>
            <Select value={contact} onValueChange={setContact}>
              <SelectTrigger id="contact" className={cn(control, "mt-auto justify-start [&>svg:last-child]:ms-auto")}>
                <MessagesSquare className="text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CONTACTS.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="name" className={fieldLabel}>نام و نام خانوادگی *</FieldLabel>
            <InputGroup className={group}>
              <InputGroupInput id="name" name="name" placeholder="نام شما" required className={groupInput} />
              <InputGroupAddon>
                <User />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="phone" className={fieldLabel}>شماره تماس *</FieldLabel>
            <InputGroup className={group}>
              <InputGroupInput id="phone" name="phone" type="tel" placeholder="09015550194" required className={groupInput} />
              <InputGroupAddon>
                <Phone />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field className="md:col-span-2">
            <FieldLabel htmlFor="company" className={fieldLabel}>نام شرکت / برند</FieldLabel>
            <InputGroup className={group}>
              <InputGroupInput id="company" name="company" placeholder="نام مجموعه" className={groupInput} />
              <InputGroupAddon>
                <Building2 />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field className="md:col-span-2">
            <FieldLabel htmlFor="details" className={fieldLabel}>توضیحات تکمیلی</FieldLabel>
            <Textarea
              id="details"
              name="details"
              placeholder="مثلاً نام نمایشگاه، نوع محصولات، تاریخ حضور و خواسته‌های خاص..."
              className={cn(control, "min-h-[110px]")}
            />
          </Field>
        </div>
      </FieldGroup>

      <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-dashed border-primary/35 bg-secondary/70 px-4 py-3.5">
        <strong className="flex items-center gap-2 text-sm">
          <Sparkles className="size-4 text-primary" />
          {/* A middle dot next to a Persian digit reads as "۰", so use a divider instead. */}
          {days} پوشش
          <span aria-hidden className="inline-block h-3.5 w-px bg-primary/30" />
          {services.length.toLocaleString("fa-IR")} خدمت انتخاب‌شده
        </strong>
        <span className="text-xs text-muted-foreground">ارسال درخواست از طریق واتساپ همین شماره انجام می‌شود.</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button type="submit" size="lg" data-magnetic className="h-12 rounded-full px-6 text-sm font-extrabold shadow-[0_10px_30px_-8px] shadow-primary/70 transition-colors">
          ارسال درخواست در واتساپ <ArrowLeft />
        </Button>
        <Button type="button" variant="outline" size="lg" data-magnetic className="h-12 rounded-full bg-transparent px-6 text-sm font-extrabold transition-colors" onClick={onCopy}>
          <Copy /> کپی متن درخواست
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">{msg}</p>
    </form>
  )
}

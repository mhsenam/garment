import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { dayKey, getDailyViews, getRecentVisits, VIEWS_TIME_ZONE } from "@/lib/views"

export const metadata: Metadata = {
  title: "آمار بازدید",
  robots: { index: false, follow: false },
}

const fa = (n: number) => n.toLocaleString("fa-IR")
const jalali = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("fa-IR", { dateStyle: "full", timeZone: "UTC" })

async function Stats() {
  await connection()
  const [rows, visits] = await Promise.all([getDailyViews(), getRecentVisits()])
  const today = dayKey()
  const yesterday = dayKey(1)
  const countOf = (day: string) => rows.find((r) => r.day === day)?.count ?? 0
  const total = rows.reduce((sum, r) => sum + r.count, 0)
  const weekAgo = dayKey(7)
  const last7 = rows.filter((r) => r.day > weekAgo)

  const tiles = [
    { label: "بازدید امروز", value: countOf(today), hint: jalali(today) },
    { label: "بازدید دیروز", value: countOf(yesterday), hint: jalali(yesterday) },
    { label: "۷ روز اخیر", value: last7.reduce((s, r) => s + r.count, 0), hint: "مجموع هفت روز گذشته" },
    { label: "کل بازدیدها", value: total, hint: `${fa(rows.length)} روز ثبت‌شده` },
  ]

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Card key={t.label}>
            <CardHeader>
              <CardDescription>{t.label}</CardDescription>
              <CardTitle className="text-3xl font-black text-primary">{fa(t.value)}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">{t.hint}</CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>بازدید به تفکیک روز</CardTitle>
          <CardDescription>منطقه زمانی: {VIEWS_TIME_ZONE}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-start">تاریخ</TableHead>
                <TableHead className="text-start">میلادی</TableHead>
                <TableHead className="text-end">بازدید</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-muted-foreground">
                    هنوز بازدیدی ثبت نشده است.
                  </TableCell>
                </TableRow>
              )}
              {rows.map((r) => (
                <TableRow key={r.day}>
                  <TableCell className="font-medium">
                    {jalali(r.day)}
                    {r.day === today && <Badge className="ms-2">امروز</Badge>}
                  </TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {r.day}
                  </TableCell>
                  <TableCell className="text-end font-bold tabular-nums">{fa(r.count)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>آخرین بازدیدها</CardTitle>
          <CardDescription>{fa(visits.length)} بازدید اخیر با جزئیات دستگاه</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-start">زمان</TableHead>
                <TableHead className="text-start">IP</TableHead>
                <TableHead className="text-start">دستگاه</TableHead>
                <TableHead className="text-start">سیستم‌عامل</TableHead>
                <TableHead className="text-start">مرورگر</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visits.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    هنوز جزئیاتی ثبت نشده است.
                  </TableCell>
                </TableRow>
              )}
              {visits.map((v, i) => (
                <TableRow key={`${v.at}-${i}`}>
                  <TableCell className="tabular-nums">
                    {new Date(v.at).toLocaleString("fa-IR", {
                      timeZone: VIEWS_TIME_ZONE,
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </TableCell>
                  <TableCell dir="ltr" className="text-start font-mono text-xs">{v.ip}</TableCell>
                  <TableCell dir="ltr" className="text-start">{v.device}</TableCell>
                  <TableCell dir="ltr" className="text-start">{v.os}</TableCell>
                  <TableCell dir="ltr" className="text-start">{v.browser}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

export default function ViewsCountsPage() {
  return (
    <main className="wrap flex flex-col gap-6 py-10">
      <div>
        <h1 className="text-3xl font-black">آمار بازدید وب‌سایت</h1>
        <p className="text-sm text-muted-foreground">هر بار باز شدن صفحه اصلی یک بازدید ثبت می‌شود.</p>
      </div>
      <Suspense fallback={<p className="text-muted-foreground">در حال بارگذاری...</p>}>
        <Stats />
      </Suspense>
    </main>
  )
}

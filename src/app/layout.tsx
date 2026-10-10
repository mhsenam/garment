import type { Metadata, Viewport } from "next"
import { Vazirmatn } from "next/font/google"
import { Direction } from "radix-ui"
import "./globals.css"

const vazirmatn = Vazirmatn({
  variable: "--font-sans",
  subsets: ["arabic", "latin"],
})

export const metadata: Metadata = {
  title: "گارمنت تیم | نمونه‌کارها و خدمات نمایشگاهی",
  description:
    "گارمنت تیم؛ پوشش تخصصی شما در نمایشگاه، عکاسی، تصویربرداری، ریلز، استوری و تدوین حرفه‌ای.",
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  // Lets env(safe-area-inset-*) report the iPhone home-bar area for the bottom dock.
  viewportFit: "cover",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} antialiased`}>
      <body>
        <Direction.Provider dir="rtl">{children}</Direction.Provider>
      </body>
    </html>
  )
}

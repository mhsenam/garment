import type { Metadata, Viewport } from "next"
import { Estedad, Lalezar, Vazirmatn } from "next/font/google"
import { Direction } from "radix-ui"
import "./globals.css"

// Body text: Vazirmatn. Headings: Estedad. Poster accents: Lalezar. All Persian-native.
const vazirmatn = Vazirmatn({ variable: "--font-sans", subsets: ["arabic", "latin"] })
const estedad = Estedad({ variable: "--font-display", subsets: ["arabic", "latin"] })
const lalezar = Lalezar({ variable: "--font-accent", subsets: ["arabic", "latin"], weight: "400", preload: false })

export const metadata: Metadata = {
  title: "گارمنت تیم | نمونه‌کارها و خدمات نمایشگاهی",
  description:
    "گارمنت تیم؛ پوشش تخصصی شما در نمایشگاه، عکاسی، تصویربرداری، ریلز، استوری و تدوین حرفه‌ای.",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060a18" },
  ],
  // Lets env(safe-area-inset-*) report the iPhone home-bar area for the bottom dock.
  viewportFit: "cover",
}

// Runs before paint: saved choice wins, otherwise follow the OS. Avoids a light flash in dark mode.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      // The theme script changes the class before hydration.
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${estedad.variable} ${lalezar.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Direction.Provider dir="rtl">{children}</Direction.Provider>
      </body>
    </html>
  )
}

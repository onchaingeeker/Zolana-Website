import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Zolana - Zcash Rewards Token | Turn Loyalty Into Profit",
  description: "$Zolana – Zcash Rewards Token turns loyalty into profit. The more you hold, the more you earn.",
  keywords: ["Zolana", "Zcash", "crypto", "rewards", "token", "blockchain"],
  authors: [{ name: "Zolana" }],
  openGraph: {
    title: "Zolana - Zcash Rewards Token",
    description: "$Zolana – Zcash Rewards Token turns loyalty into profit. The more you hold, the more you earn.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zolana - Zcash Rewards Token",
    description: "$Zolana – Zcash Rewards Token turns loyalty into profit. The more you hold, the more you earn.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}


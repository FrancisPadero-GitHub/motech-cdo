import type { Metadata } from "next"
import { Poppins, Libre_Baskerville, IBM_Plex_Mono } from "next/font/google"
import { SetRouteTheme } from "@/components/theme-provider"

const fontSans = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
})

const fontSerif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
})

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Motech CDO | Complete Auto Care in Pueblo de Oro | Call 0953-564-4211",
  description:
    "Dealership-grade auto maintenance, computer diagnostics, brake repairs, and PMS in Cagayan De Oro. Fast turnaround and direct on-call booking.",
}

export default function Landing2Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div
      className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} font-sans antialiased light theme-luxury`}
      data-theme="luxury"
      style={{ colorScheme: "light" }}
    >
      <SetRouteTheme theme="light" />
      {children}
    </div>
  )
}


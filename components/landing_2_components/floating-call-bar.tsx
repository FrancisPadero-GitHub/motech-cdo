"use client"

import * as React from "react"
import { BookingDialog } from "./booking-dialog"
import { BUSINESS_INFO } from "./types"
import { CalendarDaysIcon, PhoneCallIcon } from "lucide-react"

export function FloatingCallBar() {
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      // Show floating bar after scrolling 150px
      setIsVisible(window.scrollY > 150)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Mobile Sticky Bottom Dock */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-card/95 backdrop-blur-md border-t border-border p-3 shadow-xl animate-in slide-in-from-bottom duration-300">
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-card/95 backdrop-blur-md border-t border-border px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-xl animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center gap-2">
          <a
            href={`tel:${BUSINESS_INFO.phoneClean}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs shadow-md active:scale-95 transition-transform"
            className="flex-1 flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs shadow-md active:scale-95 transition-transform"
          >
            <PhoneCallIcon className="size-4" />
            <span>Call: {BUSINESS_INFO.phone}</span>
            <PhoneCallIcon className="size-4 shrink-0" />
            <span className="hidden xs:inline truncate">Call {BUSINESS_INFO.phone}</span>
            <span className="xs:hidden">Call Now</span>
          </a>

          <BookingDialog>
            <button className="flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-background border border-border text-foreground font-semibold text-xs active:scale-95 transition-transform shadow-2xs">
              <CalendarDaysIcon className="size-4 text-primary" />
            <button className="flex-1 flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2.5 rounded-xl bg-background border border-border text-foreground font-semibold text-xs active:scale-95 transition-transform shadow-2xs cursor-pointer">
              <CalendarDaysIcon className="size-4 text-primary shrink-0" />
              <span>Book Bay</span>
            </button>
          </BookingDialog>
        </div>
      </div>

      {/* Desktop Floating Subtle Pill in Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2.5 p-2 rounded-2xl bg-card/90 backdrop-blur-md border border-border shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-300">
        <a
          href={`tel:${BUSINESS_INFO.phoneClean}`}
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-sm transition-all group"
        >
          <div className="size-6 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <PhoneCallIcon className="size-3.5 text-primary-foreground" />
          </div>
          <div>
            <span className="block text-[10px] text-primary-foreground/80 uppercase font-mono leading-none">Instant Call</span>
            <span className="text-xs">{BUSINESS_INFO.phone}</span>
          </div>
        </a>

        <BookingDialog>
          <button className="px-3 py-2 rounded-xl bg-background hover:bg-muted border border-border text-foreground text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs">
            <CalendarDaysIcon className="size-3.5 text-primary" />
            <span>Book</span>
          </button>
        </BookingDialog>
      </div>
    </>
  )
}


"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import { BUSINESS_INFO } from "./types"
import { CalendarDaysIcon, ClockIcon, MapPinIcon, PhoneCallIcon } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl border border-border bg-gradient-to-b from-card via-card to-muted/40 p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto shadow-lg overflow-hidden">
          {/* Subtle glow highlight */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 size-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              Express Bay Reservations Open
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
              Keep Your Vehicle in Peak Condition Today.
            </h2>

            <p className="text-muted-foreground text-sm sm:text-base">
              Call our Pueblo de Oro branch to speak with a certified advisor, or book your bay online in under 30 seconds.
            </p>

            {/* Big CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow-md shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <PhoneCallIcon className="size-4" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>

              <BookingDialog>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-7 rounded-xl border-border bg-card hover:bg-muted text-foreground font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs"
                >
                  <CalendarDaysIcon className="size-4 mr-2 text-primary" />
                  Book Bay Online
                </Button>
              </BookingDialog>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPinIcon className="size-3.5 text-primary" />
                Pueblo de Oro, CDO
              </span>
              <span className="text-border">•</span>
              <span className="flex items-center gap-1.5">
                <ClockIcon className="size-3.5 text-emerald-600" />
                Mon–Sat: 8:00 AM – 5:00 PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


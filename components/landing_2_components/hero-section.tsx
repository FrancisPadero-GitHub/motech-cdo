"use client"

import * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import { BUSINESS_INFO } from "./types"
import {
  CalendarDaysIcon,
  CheckCircle2Icon,
  ClockIcon,
  MapPinIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
} from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Background imagery with subtle overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/hero_workshop.jpg"
          alt="Motech CDO Workshop"
          fill
          priority
          className="object-cover object-center opacity-10 brightness-95 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/95 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent opacity-80" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Subtle Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/90 border border-border text-foreground text-xs backdrop-blur-sm shadow-xs">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            <span className="font-semibold text-foreground">Pueblo de Oro</span>
            <span className="text-muted-foreground/60">•</span>
            <span>Cagayan De Oro</span>
            <span className="text-muted-foreground/60">•</span>
            <span className="text-muted-foreground">Complete Auto Care</span>
          </div>

          {/* Punchy, subtle title with high-contrast emphasis */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
            Auto Care You Can Trust. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/85 to-accent-foreground">
              Zero Guesswork.
            </span>
          </h1>

          {/* Short, direct description */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal leading-relaxed">
            Dealership-quality computerized diagnostics, certified PMS oil changes, brake repairs, and aircon care — at fair, honest rates.
          </p>

          {/* High-Impact CTA Cluster */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md mx-auto">
            {/* Primary Action: Direct Dial */}
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow-md shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PhoneCallIcon className="size-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>

            {/* Secondary Action: Book Bay */}
            <BookingDialog>
              <Button
                variant="outline"
                className="flex-1 h-12 px-6 rounded-lg border-border bg-card/80 hover:bg-muted text-foreground font-semibold text-sm backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs"
              >
                <CalendarDaysIcon className="size-4 mr-2 text-primary" />
                Book Service Bay
              </Button>
            </BookingDialog>
          </div>

          {/* Fast On-Call Assistance Line */}
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
            <ClockIcon className="size-3.5 text-emerald-600" />
            <span>Need immediate roadside check or same-day slot? Direct dial available Mon–Sat.</span>
          </p>
        </div>

        {/* 4 Subtle Value Highlights */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="rounded-xl border border-border bg-card/90 backdrop-blur-md p-4 text-center hover:border-primary/30 transition-all shadow-xs">
            <ClockIcon className="size-5 text-primary mx-auto mb-2" />
            <h4 className="text-sm font-bold text-foreground">Express Turnaround</h4>
            <p className="text-xs text-muted-foreground mt-1">PMS ready in 45–60 mins</p>
          </div>

          <div className="rounded-xl border border-border bg-card/90 backdrop-blur-md p-4 text-center hover:border-primary/30 transition-all shadow-xs">
            <ShieldCheckIcon className="size-5 text-primary mx-auto mb-2" />
            <h4 className="text-sm font-bold text-foreground">6-Month Warranty</h4>
            <p className="text-xs text-muted-foreground mt-1">On parts and workmanship</p>
          </div>

          <div className="rounded-xl border border-border bg-card/90 backdrop-blur-md p-4 text-center hover:border-primary/30 transition-all shadow-xs">
            <CheckCircle2Icon className="size-5 text-primary mx-auto mb-2" />
            <h4 className="text-sm font-bold text-foreground">Free 25-Point Check</h4>
            <p className="text-xs text-muted-foreground mt-1">Included with every PMS</p>
          </div>

          <div className="rounded-xl border border-border bg-card/90 backdrop-blur-md p-4 text-center hover:border-primary/30 transition-all shadow-xs">
            <MapPinIcon className="size-5 text-primary mx-auto mb-2" />
            <h4 className="text-sm font-bold text-foreground">Pueblo de Oro CDO</h4>
            <p className="text-xs text-muted-foreground mt-1">Easy access from Uptown</p>
          </div>
        </div>
      </div>
    </section>
  )
}

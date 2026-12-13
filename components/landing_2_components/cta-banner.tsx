"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import { BUSINESS_INFO } from "./types"
import { CalendarDaysIcon, ClockIcon, MapPinIcon, PhoneCallIcon } from "lucide-react"

export function CtaBanner() {
  const containerRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Smooth scroll parallax translation
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1.12, 1.18])

  return (
    <section ref={containerRef} className="py-16 sm:py-20 relative overflow-hidden bg-neutral-950 text-white border-t border-b border-neutral-800/80">
    <section ref={containerRef} className="py-12 sm:py-20 relative overflow-hidden bg-neutral-950 text-white border-t border-b border-neutral-800/80">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto shadow-2xl overflow-hidden">
        <div className="relative rounded-2xl sm:rounded-3xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-6 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto shadow-2xl overflow-hidden">
          {/* Dynamic Unique Car Background with Parallax Scroll Transition - Zero White Wash */}
          <motion.div
            style={{ y: yParallax, scale: scaleParallax }}
            className="absolute inset-0 z-0 pointer-events-none will-change-transform"
          >
            <Image
              src="/images/car_cta_bg.jpg"
              alt="Performance Luxury Vehicle"
              fill
              priority
              quality={95}
              className="object-cover object-center opacity-85 filter contrast-115 brightness-95"
            />
            {/* Cinematic Gradient Overlays to preserve ultra-crisp typography with zero white overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/50 to-neutral-950/85" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-950/20 via-neutral-950/50 to-neutral-950/85" />
          </motion.div>

          {/* Subtle glow highlight */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 size-72 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/80 border border-white/15 text-xs font-semibold text-neutral-200 backdrop-blur-md shadow-md">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              Express Bay Reservations Open
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Keep Your Vehicle in Peak Condition Today.
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base">
            <p className="text-neutral-300 text-xs sm:text-base">
              Call our Pueblo de Oro branch to speak with a certified advisor, or book your bay online in under 30 seconds.
            </p>

            {/* Big CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-md mx-auto">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-11 sm:h-12 px-6 sm:px-7 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <PhoneCallIcon className="size-4" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>

              <BookingDialog>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-7 rounded-xl border-white/20 bg-neutral-800/80 hover:bg-neutral-800 text-white font-semibold text-sm backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md"
                  className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-7 rounded-xl border-white/20 bg-neutral-800/80 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md justify-center"
                >
                  <CalendarDaysIcon className="size-4 mr-2 text-primary" />
                  Book Bay Online
                </Button>
              </BookingDialog>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-400">
            <div className="pt-3 sm:pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5">
                <MapPinIcon className="size-3.5 text-primary" />
                Pueblo de Oro, CDO
              </span>
              <span className="text-neutral-600">•</span>
              <span className="text-neutral-600 hidden xs:inline">•</span>
              <span className="flex items-center gap-1.5">
                <ClockIcon className="size-3.5 text-emerald-400" />
                Mon–Sat: 8:00 AM – 5:00 PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


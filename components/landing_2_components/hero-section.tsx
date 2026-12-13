"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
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
  const containerRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Cinematic parallax depth & smooth scale-in transition
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const opacityParallax = useTransform(scrollYProgress, [0, 0.85], [1, 0.4])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 bg-neutral-950 text-white"
      className="relative min-h-fit sm:min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden pt-8 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 bg-neutral-950 text-white"
    >
      {/* Dynamic luxury car backdrop with directional lighting & scroll parallax (Sage Auto Repair bold dark stage style) */}
      <motion.div
        style={{ y: yParallax, scale: scaleParallax, opacity: opacityParallax }}
        className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/car-background.png"
          alt="Precision Engineered Car Care"
          fill
          priority
          quality={95}
          className="object-cover object-[80%_center] sm:object-[75%_center] lg:object-[right_center] opacity-95 filter contrast-110 brightness-100"
        />

        {/* Deep dark studio scrim matching the car's shadows on the left for maximum text contrast */}
        <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/75 via-45% to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-neutral-950/80 via-transparent to-neutral-950/40" />
        <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/85 sm:via-neutral-950/75 via-60% sm:via-45% to-neutral-950/40 sm:to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-neutral-950/60 sm:to-neutral-950/40" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 my-auto">
        <div className="max-w-2xl text-left space-y-6">
        <div className="max-w-2xl text-left space-y-4 sm:space-y-6">
          {/* Subtle Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/80 border border-white/15 text-neutral-200 text-xs backdrop-blur-md shadow-lg">
          <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-neutral-900/80 border border-white/15 text-neutral-200 text-xs backdrop-blur-md shadow-lg">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            <span className="font-semibold text-white">Pueblo de Oro</span>
            <span className="text-neutral-500">•</span>
            <span>Cagayan De Oro</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-300">Precision Auto Care</span>
            <span className="text-neutral-500 hidden xs:inline">•</span>
            <span className="text-neutral-300 hidden xs:inline">Precision Auto Care</span>
          </div>

          {/* Punchy, high-contrast title aligned to the dark negative space */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
          <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] sm:leading-[1.12]">
            Expert Care. <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-red-400 to-amber-300">
              Built for the Long Run.
            </span>
          </h1>

          {/* Short, direct description */}
          <p className="text-base sm:text-lg text-neutral-300 max-w-xl font-normal leading-relaxed">
          <p className="text-sm sm:text-base lg:text-lg text-neutral-300 max-w-xl font-normal leading-relaxed">
            Keep your vehicle performing at its peak with scheduled maintenance, precise diagnostics, and complete bumper-to-bumper mechanical care at fair, transparent rates.
          </p>

          {/* High-Impact CTA Cluster */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-md">
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 max-w-md">
            {/* Primary Action: Direct Dial */}
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 h-11 sm:h-12 px-5 sm:px-6 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PhoneCallIcon className="size-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>

            {/* Secondary Action: Book Bay */}
            <BookingDialog>
              <Button
                variant="outline"
                className="flex-1 h-12 px-6 rounded-lg border-white/20 bg-neutral-900/70 hover:bg-neutral-800 text-white font-semibold text-sm backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md"
                className="w-full sm:flex-1 h-11 sm:h-12 px-5 sm:px-6 rounded-lg border-white/20 bg-neutral-900/70 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md"
              >
                <CalendarDaysIcon className="size-4 mr-2 text-primary" />
                Book Service Bay
              </Button>
            </BookingDialog>
          </div>

          {/* Fast On-Call Assistance Line */}
          <p className="text-xs text-neutral-400 flex items-center gap-2">
            <ClockIcon className="size-3.5 text-emerald-400" />
          <p className="text-[11px] sm:text-xs text-neutral-400 flex items-center gap-2 pt-1 sm:pt-0">
            <ClockIcon className="size-3.5 text-emerald-400 shrink-0" />
            <span>Need immediate roadside check or same-day slot? Direct dial available Mon–Sat.</span>
          </p>
        </div>
      </div>

      {/* 4 Value Highlights floating on frosted dark glass cards */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl">
          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-4 hover:border-primary/50 transition-all shadow-md">
            <ClockIcon className="size-5 text-primary mb-2" />
            <h4 className="text-sm font-bold text-white">Express Turnaround</h4>
            <p className="text-xs text-neutral-400 mt-1">PMS ready in 45–60 mins</p>
      <div className="container relative z-10 mx-auto px-4 sm:px-6 pt-10 sm:pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 max-w-5xl">
          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-3 sm:p-4 hover:border-primary/50 transition-all shadow-md">
            <ClockIcon className="size-4 sm:size-5 text-primary mb-1.5 sm:mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-white">Express Turnaround</h4>
            <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5 sm:mt-1">PMS ready in 45–60 mins</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-4 hover:border-primary/50 transition-all shadow-md">
            <ShieldCheckIcon className="size-5 text-primary mb-2" />
            <h4 className="text-sm font-bold text-white">6-Month Warranty</h4>
            <p className="text-xs text-neutral-400 mt-1">On parts and workmanship</p>
          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-3 sm:p-4 hover:border-primary/50 transition-all shadow-md">
            <ShieldCheckIcon className="size-4 sm:size-5 text-primary mb-1.5 sm:mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-white">6-Month Warranty</h4>
            <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5 sm:mt-1">On parts & labor</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-4 hover:border-primary/50 transition-all shadow-md">
            <CheckCircle2Icon className="size-5 text-primary mb-2" />
            <h4 className="text-sm font-bold text-white">Free 25-Point Check</h4>
            <p className="text-xs text-neutral-400 mt-1">Included with every PMS</p>
          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-3 sm:p-4 hover:border-primary/50 transition-all shadow-md">
            <CheckCircle2Icon className="size-4 sm:size-5 text-primary mb-1.5 sm:mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-white">Free 25-Point Check</h4>
            <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5 sm:mt-1">Included with every PMS</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-4 hover:border-primary/50 transition-all shadow-md">
            <MapPinIcon className="size-5 text-primary mb-2" />
            <h4 className="text-sm font-bold text-white">Pueblo de Oro CDO</h4>
            <p className="text-xs text-neutral-400 mt-1">Easy access from Uptown</p>
          <div className="rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-3 sm:p-4 hover:border-primary/50 transition-all shadow-md">
            <MapPinIcon className="size-4 sm:size-5 text-primary mb-1.5 sm:mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-white">Pueblo de Oro CDO</h4>
            <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5 sm:mt-1">Easy access from Uptown</p>
          </div>
        </div>
      </div>
    </section>
  )
}

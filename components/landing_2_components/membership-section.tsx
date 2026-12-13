"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { BadgeCheckIcon, SparklesIcon, TagIcon, WrenchIcon, ZapIcon } from "lucide-react"
import { BookingDialog } from "./booking-dialog"
import { Button } from "@/components/ui/button"

// Discount tiers shown in the membership benefits breakdown
const MEMBERSHIP_BENEFITS = [
  {
    icon: WrenchIcon,
    label: "Labor Services",
    discount: "20%",
    description: "All labor charges for repairs, maintenance, and installations.",
    highlight: true,
  },
  {
    icon: ZapIcon,
    label: "Lubes, Tires, Batteries & Oils",
    discount: "15%",
    description: "Engine oils, lubricants, tires, and automotive batteries.",
    highlight: false,
  },
  {
    icon: TagIcon,
    label: "Major Parts",
    discount: "5%",
    description: "Engine components, transmission parts, and major assemblies.",
    highlight: false,
  },
]

export function MembershipSection() {
  const containerRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Fluid vertical parallax translation and subtle rotation on scroll
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1])

  return (
    <section
      ref={containerRef}
      id="membership"
      className="py-16 sm:py-24 bg-neutral-950 text-white relative overflow-hidden border-b border-neutral-800/80"
    >
      {/* Unique Porsche Performance Car Parallax Backdrop - Dark Studio Stage, Zero White Wash */}
      <motion.div
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/car_membership_bg.jpg"
          alt="Modern Performance Car"
          fill
          priority
          quality={95}
          className="object-cover object-center opacity-85 filter contrast-115 brightness-95"
        />
        {/* Dark studio scrims matching hero-section - full car visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/50 to-neutral-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-950/20 via-neutral-950/50 to-neutral-950/85" />
      </motion.div>

      {/* Subtle radial glow in the background */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-neutral-200 shadow-md">
            <SparklesIcon className="size-3 text-primary" />
            <span>Exclusive Member Savings</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Motech Membership Program
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base">
            Join once and enjoy year-round discounts on labor, parts, and consumables every visit - no points, no
            expiry, just straight savings.
          </p>
        </div>

        {/* Main card - Frosted Dark Glass */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md shadow-2xl overflow-hidden">
            {/* Membership fee banner */}
            <div className="bg-gradient-to-r from-primary/95 to-primary p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                  <BadgeCheckIcon className="size-7 text-white" />
            <div className="bg-gradient-to-r from-primary/95 to-primary p-5 sm:p-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="size-12 sm:size-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                  <BadgeCheckIcon className="size-6 sm:size-7 text-white" />
                </div>
                <div>
                  <p className="text-white/80 text-xs font-semibold uppercase tracking-wider">
                  <p className="text-white/80 text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                    Annual Membership Fee
                  </p>
                  <p className="text-white font-extrabold text-3xl sm:text-4xl leading-none mt-0.5">
                  <p className="text-white font-extrabold text-2xl sm:text-4xl leading-none mt-0.5">
                    ₱300
                  </p>
                  <p className="text-white/80 text-xs mt-1">
                  <p className="text-white/80 text-[11px] sm:text-xs mt-1">
                    Same rate applies for membership renewal
                  </p>
                </div>
              </div>

              <BookingDialog>
              <BookingDialog defaultService="Motech Annual Membership (₱300)">
                <Button
                  variant="secondary"
                  className="shrink-0 h-10 px-6 rounded-xl font-bold text-sm bg-white text-primary hover:bg-white/90 shadow-lg cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                  className="w-full sm:w-auto shrink-0 h-10 px-6 rounded-xl font-bold text-xs sm:text-sm bg-white text-primary hover:bg-white/90 shadow-lg cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] justify-center"
                >
                  Get Membership
                </Button>
              </BookingDialog>
            </div>

            {/* Discount breakdown */}
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono mb-5">
            <div className="p-5 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono mb-4 sm:mb-5">
                Member Discount Breakdown
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {MEMBERSHIP_BENEFITS.map((benefit) => {
                  const Icon = benefit.icon
                  return (
                    <div
                      key={benefit.label}
                      className={`rounded-xl border p-5 space-y-3 transition-colors ${
                      className={`rounded-xl border p-4 sm:p-5 space-y-2.5 sm:space-y-3 transition-colors ${
                        benefit.highlight
                          ? "border-primary/50 bg-primary/10"
                          : "border-white/10 bg-neutral-800/60 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`size-9 rounded-lg flex items-center justify-center ${
                          className={`size-8 sm:size-9 rounded-lg flex items-center justify-center ${
                            benefit.highlight ? "bg-primary/20" : "bg-neutral-800"
                          }`}
                        >
                          <Icon
                            className={`size-4 ${benefit.highlight ? "text-primary" : "text-neutral-400"}`}
                          />
                        </div>
                        {/* Discount badge */}
                        <span
                          className={`px-2.5 py-1 rounded-md text-sm font-extrabold tabular-nums ${
                          className={`px-2.5 py-1 rounded-md text-xs sm:text-sm font-extrabold tabular-nums ${
                            benefit.highlight
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "bg-white/10 text-white"
                          }`}
                        >
                          {benefit.discount} off
                        </span>
                      </div>

                      <div>
                        <p className="text-white font-bold text-sm leading-snug">{benefit.label}</p>
                        <p className="text-white font-bold text-xs sm:text-sm leading-snug">{benefit.label}</p>
                        <p className="text-neutral-300 text-xs mt-1 leading-relaxed">{benefit.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Fine print */}
              <p className="mt-6 text-[11px] text-neutral-400 text-center leading-relaxed">
              <p className="mt-5 sm:mt-6 text-[11px] text-neutral-400 text-center leading-relaxed">
                Discounts apply per visit and cannot be combined with other ongoing promos. Membership is
                non-transferable and valid at the Pueblo de Oro branch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


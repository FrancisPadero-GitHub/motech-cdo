"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BUSINESS_INFO } from "./types"
import {
  CheckCircle2Icon,
  ClockIcon,
  CopyIcon,
  ExternalLinkIcon,
  MapPinIcon,
  NavigationIcon,
  PhoneCallIcon,
} from "lucide-react"

export function LocationMapSection() {
  const [copied, setCopied] = React.useState(false)
  const containerRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const yParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1])

  const handleCopyAddress = () => {
    void navigator.clipboard.writeText(BUSINESS_INFO.address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      ref={containerRef}
      id="location"
      className="py-16 sm:py-24 bg-neutral-950 text-white relative overflow-hidden border-t border-b border-neutral-800/80"
    >
      {/* Unique Night Road / Facility Vehicle Backdrop with Parallax Scroll - Zero White Wash */}
      <motion.div
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/car_location_bg.jpg"
          alt="Night Road & Facility Arrival"
          fill
          priority
          quality={95}
          className="object-cover object-center opacity-85 filter contrast-115 brightness-95"
        />
        {/* Dark studio scrims matching hero-section - full car visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/50 to-neutral-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-950/20 via-neutral-950/50 to-neutral-950/85" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-neutral-200 shadow-md">
            <MapPinIcon className="size-3 text-primary" />
            <span>Facility Location</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Visit Our Pueblo de Oro Workshop
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base">
            Easily accessible for drivers coming from Uptown CDO, Airport Road, Xavier Heights, and Masterson Avenue.
          </p>
        </div>

        {/* 2-Column Grid: Location Details + Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch max-w-6xl mx-auto">
          {/* Details Card - Frosted Dark Glass */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-5 sm:p-8 space-y-6 shadow-2xl">
            <div className="space-y-6">
              {/* Address block */}
              <div className="space-y-2">
                <span className="text-xs uppercase font-mono tracking-wider text-neutral-400">
                  Physical Workshop Address
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {BUSINESS_INFO.address}
                </h3>
                <p className="text-xs text-neutral-300">
                  Landmark: {BUSINESS_INFO.landmark}
                </p>

                <div className="pt-2 flex items-center gap-2">
                <div className="pt-2 flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyAddress}
                    className="border-white/15 bg-neutral-800/80 text-white hover:bg-neutral-800 text-xs h-8 shadow-sm"
                    className="border-white/15 bg-neutral-800/80 text-white hover:bg-neutral-800 text-xs h-8 shadow-sm cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2Icon className="size-3 text-emerald-400 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="size-3 mr-1" />
                        Copy Address
                      </>
                    )}
                  </Button>

                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs px-3 h-8 rounded-md bg-neutral-800/80 border border-white/15 text-white hover:border-primary/50 hover:bg-neutral-800 transition-colors shadow-sm"
                  >
                    <NavigationIcon className="size-3 text-primary" />
                    <span>Get Directions</span>
                    <ExternalLinkIcon className="size-3 text-neutral-400" />
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="space-y-2 pt-4 border-t border-white/10">
                <span className="text-xs uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                  <ClockIcon className="size-3.5 text-primary" />
                  Operating Hours
                </span>
                <div className="space-y-1 text-xs">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-neutral-200">
                    <span>Monday – Saturday</span>
                    <span className="font-semibold text-white">8:00 AM – 5:00 PM</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Sunday</span>
                    <span>Closed (On-Call Viber Hotline)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Calling Hotline Card */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase text-neutral-400 block">
                Direct Contact Lines
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="flex items-center gap-2 p-3 rounded-xl bg-primary/20 border border-primary/30 text-white hover:bg-primary/25 transition-colors group"
                >
                  <PhoneCallIcon className="size-4 text-primary shrink-0" />
                  <div className="text-left min-w-0">
                    <span className="block text-[10px] text-neutral-400 uppercase">Call Main Phone</span>
                    <span className="font-bold text-xs truncate block text-white">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>

                <a
                  href={`https://viber.click/${BUSINESS_INFO.viberClean}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#7360f2]/20 border border-[#7360f2]/30 text-white hover:bg-[#7360f2]/25 transition-colors group"
                >
                  <div className="size-2 rounded-full bg-[#7360f2] shrink-0" />
                  <div className="text-left min-w-0">
                    <span className="block text-[10px] text-neutral-400 uppercase">Viber Advisor</span>
                    <span className="font-bold text-xs truncate block text-white">{BUSINESS_INFO.viber}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 overflow-hidden bg-neutral-900/80 shadow-2xl relative min-h-[380px] lg:min-h-[460px]">
          <div className="lg:col-span-7 rounded-2xl border border-white/10 overflow-hidden bg-neutral-900/80 shadow-2xl relative min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]">
            <iframe
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px" }}
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Motech CDO Google Maps Location"
              className="w-full h-full opacity-90 hover:opacity-100 transition-all duration-300"
              className="w-full h-full opacity-90 hover:opacity-100 transition-all duration-300 min-h-[300px]"
            />
            {/* Overlay quick chip */}
            <div className="absolute top-4 left-4 bg-neutral-950/90 backdrop-blur-md border border-white/15 rounded-lg px-3 py-2 text-xs text-white shadow-md pointer-events-none">
              <p className="font-bold text-white">Motech Auto Care CDO</p>
              <p className="text-[11px] text-neutral-400">Pueblo de Oro, Cagayan de Oro</p>
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-neutral-950/90 backdrop-blur-md border border-white/15 rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs text-white shadow-md pointer-events-none">
              <p className="font-bold text-white text-[11px] sm:text-xs">Motech Auto Care CDO</p>
              <p className="text-[10px] sm:text-[11px] text-neutral-400">Pueblo de Oro, Cagayan de Oro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



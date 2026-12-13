"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import type { ServiceItem } from "./types"
import { BUSINESS_INFO } from "./types"
import {
  CalendarDaysIcon,
  CheckIcon,
  ClockIcon,
  PhoneCallIcon,
  WrenchIcon,
} from "lucide-react"

const SERVICES_LIST: ServiceItem[] = [
  {
    id: "pms",
    title: "PMS & Oil Change",
    badge: "Most Popular",
    priceStarting: "₱1,499",
    duration: "45–60 mins",
    shortDesc: "Complete mineral, semi-synthetic, or fully synthetic engine oil change with OEM filter replacement.",
    image: "/images/service_oil_pms.jpg",
    keyPoints: [
      "OEM-grade oil filter included",
      "Free 25-point comprehensive safety inspection",
      "Fluid level checks & top-ups",
    ],
  },
  {
    id: "diagnostics",
    title: "Computer Diagnostics (OBD-II)",
    badge: "Dealership Tech",
    priceStarting: "₱850",
    duration: "30 mins",
    shortDesc: "Scan check engine, ABS, airbag, and transmission warning lights with dealership-level scanners.",
    image: "/images/car_diagnostics.jpg",
    keyPoints: [
      "Full ECU diagnostic scan & error clearing",
      "Live sensor readings & battery load test",
      "Transparent diagnostic report",
    ],
  },
  {
    id: "brakes",
    title: "Brake Servicing & Rotors",
    badge: "Safety Priority",
    priceStarting: "₱950",
    duration: "1–2 hours",
    shortDesc: "Ceramic pad replacement, caliper pin servicing, and precision disc rotor resurfacing.",
    image: "/images/service_brakes.jpg",
    keyPoints: [
      "Front & rear brake pad fitting",
      "Precision disc rotor resurfacing",
      "DOT 3/4 brake fluid flush & bleed",
    ],
  },
  {
    id: "aircon",
    title: "Aircon Cleaning & Freon",
    badge: "Mindanao Heat Ready",
    priceStarting: "₱1,200",
    duration: "1–2 hours",
    shortDesc: "Deep evaporator cleaning, vacuum leak testing, and R134a/R1234yf freon recharge for ice-cold airflow.",
    image: "/images/service_aircon.jpg",
    keyPoints: [
      "Evaporator deep clean & antibacterial wash",
      "Freon top-up & compressor oil flush",
      "Cabin air filter cleaning/replacement",
    ],
  },
  {
    id: "alignment",
    title: "3D Wheel Alignment",
    badge: "Precision Handling",
    priceStarting: "₱650",
    duration: "45 mins",
    shortDesc: "Laser-guided 3D computerized alignment and high-speed dynamic wheel balancing.",
    image: "/images/service_wheel_align.jpg",
    keyPoints: [
      "Computerized 4-wheel alignment",
      "Eliminates tire uneven wear & pulling",
      "High-speed lead balancing",
    ],
  },
  {
    id: "suspension",
    title: "Suspension & Underchassis",
    badge: "Rough Road Ready",
    priceStarting: "₱800",
    duration: "1–3 hours",
    shortDesc: "Eliminate squeaks and rattling with shock absorber, bushing, ball joint, and tie rod replacements.",
    image: "/images/hero_workshop.jpg",
    keyPoints: [
      "Full underchassis inspection & lift test",
      "Bushing, tie-rod & rack-end replacement",
      "Heavy-duty shock absorber installs",
    ],
  },
]

export function ServicesSection() {
  const [selectedService, setSelectedService] = React.useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  const containerRef = React.useRef<HTMLElement>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [isInteracting, setIsInteracting] = React.useState(false)
  const isDown = React.useRef(false)
  const startX = React.useRef(0)
  const startScrollLeft = React.useRef(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Smooth scroll parallax translation
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.08, 1.15])

  // Continuous slow auto-scroll marquee ticker with seamless looping & user scrollability
  React.useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let animId: number
    let lastTime = performance.now()

    const step = (time: number) => {
      const delta = time - lastTime
      lastTime = time

      if (!isInteracting && !isDown.current) {
        el.scrollLeft += delta * 0.045 // ~45px per second slow smooth scroll
        const halfWidth = el.scrollWidth / 2
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth
        }
      }
      animId = requestAnimationFrame(step)
    }

    animId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animId)
  }, [isInteracting])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return
    isDown.current = true
    setIsInteracting(true)
    startX.current = e.pageX - scrollRef.current.offsetLeft
    startScrollLeft.current = scrollRef.current.scrollLeft
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX.current) * 1.4
    scrollRef.current.scrollLeft = startScrollLeft.current - walk
  }

  const handleMouseUp = () => {
    isDown.current = false
    setTimeout(() => {
      if (!isDown.current) setIsInteracting(false)
    }, 1500)
  }

  const handleMouseLeave = () => {
    isDown.current = false
    setIsInteracting(false)
  }

  const handleTouchStart = () => {
    setIsInteracting(true)
  }

  const handleTouchEnd = () => {
    setTimeout(() => {
      setIsInteracting(false)
    }, 1500)
  }

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(serviceTitle)
    setDialogOpen(true)
  }

  return (
    <section
      ref={containerRef}
      id="services"
      className="py-16 sm:py-24 bg-neutral-950 text-white relative overflow-hidden border-t border-b border-neutral-800/80"
    >
      {/* High-visibility car backdrop from the root div with directional lighting & scroll parallax */}
      <motion.div
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/car_services_bg.jpg"
          alt="Precision Engineered Car Care"
          fill
          priority
          quality={95}
          className="object-cover object-center opacity-85 filter contrast-115 brightness-95"
        />
        {/* Dark studio scrims matching hero-section - zero white overlay, full car visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/70 via-45% to-neutral-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-neutral-950/90" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Header - Sage Auto Repair inspired bumper-to-bumper clarity */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-neutral-200 shadow-md">
            <WrenchIcon className="size-3 text-primary" />
            <span>From Headlights to Taillights • Complete Auto Care</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Comprehensive Auto Services
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base">
            Dealership equipment, certified mechanics, and straightforward estimates before we touch your car.
          </p>
        </div>

        {/* Slow Scrolling & User-Scrollable Marquee Cards with Frosted Dark Glass */}
        <div className="relative w-full overflow-hidden py-4 -mx-4 sm:-mx-6 px-4 sm:px-6">
          {/* Edge fade overlays blending into dark background */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-28 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-28 bg-gradient-to-l from-neutral-950 via-neutral-950/80 to-transparent z-10" />
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 sm:w-20 lg:w-28 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 sm:w-20 lg:w-28 bg-gradient-to-l from-neutral-950 via-neutral-950/80 to-transparent z-10" />

          <div
            ref={scrollRef}
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex gap-6 overflow-x-auto scrollbar-none select-none cursor-grab active:cursor-grabbing will-change-scroll py-2"
            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-none select-none cursor-grab active:cursor-grabbing will-change-scroll py-2 touch-pan-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {[...SERVICES_LIST, ...SERVICES_LIST].map((service, index) => (
              <div
                key={`${service.id}-${index}`}
                className="w-[310px] sm:w-[350px] shrink-0 group rounded-xl border border-white/10 bg-neutral-900/80 hover:bg-neutral-900/95 backdrop-blur-md hover:border-primary/50 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
                className="w-[275px] xs:w-[310px] sm:w-[350px] shrink-0 group rounded-xl border border-white/10 bg-neutral-900/80 hover:bg-neutral-900/95 backdrop-blur-md hover:border-primary/50 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Image Banner */}
                  <div className="relative h-44 w-full overflow-hidden bg-neutral-950">
                  <div className="relative h-38 xs:h-44 w-full overflow-hidden bg-neutral-950">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 310px, 350px"
                      sizes="(max-width: 640px) 275px, (max-width: 768px) 310px, 350px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-neutral-950/80 backdrop-blur-md text-white border border-white/15 shadow-sm">
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
                      <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-semibold bg-neutral-950/80 backdrop-blur-md text-white border border-white/15 shadow-sm">
                        {service.badge}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-3">
                  <div className="p-4 sm:p-5 space-y-2.5 sm:space-y-3">
                    <div className="flex items-center justify-between text-xs text-neutral-400">
                      <span className="flex items-center gap-1">
                      <span className="flex items-center gap-1 text-[11px] sm:text-xs">
                        <ClockIcon className="size-3 text-neutral-400" />
                        <span>{service.duration}</span>
                      </span>
                      <span className="text-[11px] text-neutral-400 font-mono">Pueblo Bay</span>
                      <span className="text-[10px] sm:text-[11px] text-neutral-400 font-mono">Pueblo Bay</span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-red-400 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs text-neutral-300 leading-relaxed line-clamp-2">
                      {service.shortDesc}
                    </p>

                    <ul className="pt-2 space-y-1.5 border-t border-white/10">
                    <ul className="pt-2 space-y-1 sm:space-y-1.5 border-t border-white/10">
                      {service.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-neutral-200">
                        <li key={idx} className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-neutral-200">
                          <CheckIcon className="size-3.5 text-primary shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions Footer - Dual CTA */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-4">
                <div className="p-4 sm:p-5 pt-0 grid grid-cols-2 gap-2 mt-3 sm:mt-4">
                  <Button
                    onClick={() => handleBookService(service.title)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs h-9 shadow-sm cursor-pointer"
                  >
                    <CalendarDaysIcon className="size-3.5 mr-1" />
                    Book Bay
                  </Button>

                  <a
                    href={`tel:${BUSINESS_INFO.phoneClean}`}
                    className="w-full inline-flex items-center justify-center gap-1 h-9 rounded-md border border-white/15 bg-neutral-800/80 hover:bg-neutral-800 text-white text-xs font-medium transition-colors"
                  >
                    <PhoneCallIcon className="size-3 text-primary" />
                    Call Hotline
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Repair Need Banner with Frosted Dark Glass */}
        <div className="mt-12 rounded-xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="mt-10 sm:mt-12 rounded-xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-5 sm:p-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 sm:gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white">
            <h4 className="text-base sm:text-xl font-bold text-white">
              Need a specialized repair or casa-alternative quote?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-300">
              Speak directly with our Pueblo de Oro master technician. We diagnose transmission, cooling, and electrical faults.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PhoneCallIcon className="size-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>

            <a
              href={`https://viber.click/${BUSINESS_INFO.viberClean}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7360f2] hover:bg-[#604ee0] text-white font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#7360f2] hover:bg-[#604ee0] text-white font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Viber: {BUSINESS_INFO.viber}</span>
            </a>
          </div>
        </div>
      </div>

      <BookingDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultService={selectedService || undefined}
      />
    </section>
  )
}


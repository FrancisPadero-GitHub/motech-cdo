"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import { BUSINESS_INFO } from "./types"
import {
  CarIcon,
  CheckCircle2Icon,
  PhoneCallIcon,
  TruckIcon,
  WrenchIcon,
} from "lucide-react"

const VEHICLE_TYPES = [
  {
    id: "pickups-suvs",
    title: "Pick-Ups & 4x4 SUVs",
    badge: "CDO's Most Serviced",
    tagline: "Diesel engines, 4WD transfer systems, heavy duty suspensions.",
    models: "Toyota Hilux / Fortuner, Ford Ranger / Everest, Mitsubishi Strada / Montero, Isuzu D-Max / mu-X, Nissan Navara",
    popularTreatments: [
      "Common-rail diesel diagnostics & injector testing",
      "Heavy-duty suspension, shock & leaf spring replacement",
      "Differential & 4x4 transfer case gear oil change",
      "Brake pad replacement & heavy rotor resurfacing",
    ],
  },
  {
    id: "sedans-compacts",
    title: "Sedans & Hatchbacks",
    badge: "City Driving Efficiency",
    tagline: "Daily commuters, gasoline and hybrid powertrains.",
    models: "Toyota Vios / Yaris, Honda Civic / City, Hyundai Accent / Elantra, Nissan Almera, Mazda 2 / 3, Kia Soluto",
    popularTreatments: [
      "Express 45-minute fully synthetic oil change",
      "CVT / Automatic transmission fluid drain & refill",
      "Laser 3D wheel alignment & tire rotation",
      "Electronic steering calibration & sensor clearing",
    ],
  },
  {
    id: "mpvs-vans",
    title: "Vans & Family MPVs",
    badge: "High Capacity Vehicles",
    tagline: "Multi-passenger comfort, cooling reliability, long-haul safety.",
    models: "Toyota HiAce / Innova / Avanza, Nissan Urvan, Hyundai Starex / Staria, Mitsubishi Xpander, Suzuki Ertiga",
    popularTreatments: [
      "Dual evaporator air conditioning deep chemical wash",
      "Clutch disc, pressure plate, and release bearing jobs",
      "Cooling system flush, thermostat, and radiator service",
      "High-mileage preventive maintenance check-ups",
    ],
  },
  {
    id: "fleets-commercial",
    title: "Commercial & Corporate Fleets",
    badge: "Business Accounts",
    tagline: "Express turnaround with transparent billing and official receipts.",
    models: "Company service vehicles, logistics L300 / Traviz, delivery fleets, executive car pools",
    popularTreatments: [
      "Scheduled fleet PMS agreements & express bay priority",
      "Full digital inspection sheets per vehicle",
      "Official BIR registered receipts & corporate invoicing",
      "Fleet preventative maintenance logs",
    ],
  },
]

const POPULAR_BRANDS = [
  "Toyota",
  "Mitsubishi",
  "Ford",
  "Isuzu",
  "Honda",
  "Nissan",
  "Hyundai",
  "Kia",
  "Mazda",
  "Geely",
  "Subaru",
  "Suzuki",
]

export function VehiclesSection() {
  const [activeTab, setActiveTab] = React.useState(0)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [dialogService, setDialogService] = React.useState("")

  const containerRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Smooth scroll parallax translation
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.07, 1.12])

  const activeVehicle = VEHICLE_TYPES[activeTab]

  const handleBookVehicle = (category: string) => {
    setDialogService(`Inspection & Service for ${category}`)
    setDialogOpen(true)
  }

  return (
    <section
      ref={containerRef}
      id="vehicles"
      className="py-16 sm:py-24 bg-neutral-950 text-white relative overflow-hidden border-b border-neutral-800/80"
    >
      {/* Unique Rugged 4x4 / SUV Backdrop with Parallax Scroll - Zero White Wash */}
      <motion.div
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/car_vehicles_bg.jpg"
          alt="Fleet & Automotive Care"
          fill
          priority
          quality={95}
          className="object-cover object-center opacity-85 filter contrast-115 brightness-95"
        />
        {/* Dark studio scrims matching hero-section - full vehicle visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/50 to-neutral-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-950/20 via-neutral-950/50 to-neutral-950/85" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-neutral-200 shadow-md">
            <CarIcon className="size-3 text-primary" />
            <span>Vehicles We Service</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Built for Every Make & Model
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base">
            Equipped with universal OBD-II diagnostic scanners, OEM fluid charts, and factory-grade torque specs.
          </p>
        </div>

        {/* Tab Buttons (Subtle Horizontal Scroll on Mobile) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none mb-8">
        {/* Tab Buttons (Smooth Edge-to-Edge Horizontal Scroll on Mobile) */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none mb-6 sm:mb-8 touch-pan-x">
          {VEHICLE_TYPES.map((vehicle, index) => (
            <button
              key={vehicle.id}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 border ${
              className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 border shrink-0 ${
                activeTab === index
                  ? "bg-neutral-900 text-white border-primary shadow-md"
                  : "bg-neutral-900/60 text-neutral-400 border-white/10 hover:text-white hover:bg-neutral-800"
              }`}
            >
              <span>{vehicle.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Card - High Impact Frosted Dark Glass */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-5 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 pb-6 border-b border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-primary/20 text-red-400 border border-primary/30">
                  {activeVehicle.badge}
                </span>
                <span className="text-xs text-neutral-400 font-mono">Pueblo de Oro Specialists</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {activeVehicle.title}
              </h3>

              <p className="text-sm text-neutral-300">
              <p className="text-xs sm:text-sm text-neutral-300">
                {activeVehicle.tagline}
              </p>
            </div>

            {/* CTA Buttons in Active Category */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
              <Button
                onClick={() => handleBookVehicle(activeVehicle.title)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs h-10 px-5 shadow-sm cursor-pointer"
                className="w-full sm:w-auto justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs h-10 px-5 shadow-sm cursor-pointer"
              >
                Book Inspection
              </Button>

              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-white/15 bg-neutral-800/80 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md border border-white/15 bg-neutral-800/80 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors"
              >
                <PhoneCallIcon className="size-3.5 text-primary" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-5 sm:pt-6">
            {/* Common Models */}
            <div className="space-y-2.5">
            <div className="space-y-2 sm:space-y-2.5">
              <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-400 font-mono flex items-center gap-1.5">
                <TruckIcon className="size-3.5 text-primary" />
                Frequently Serviced Models
              </h4>
              <p className="text-xs sm:text-sm text-neutral-200 font-medium bg-neutral-800/50 p-3.5 rounded-xl border border-white/10 leading-relaxed">
              <p className="text-xs sm:text-sm text-neutral-200 font-medium bg-neutral-800/50 p-3 sm:p-3.5 rounded-xl border border-white/10 leading-relaxed">
                {activeVehicle.models}
              </p>
            </div>

            {/* Popular Treatments */}
            <div className="space-y-2.5">
            <div className="space-y-2 sm:space-y-2.5">
              <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-400 font-mono flex items-center gap-1.5">
                <WrenchIcon className="size-3.5 text-primary" />
                Recommended Treatments
              </h4>
              <ul className="space-y-2">
                {activeVehicle.popularTreatments.map((treatment, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                    <CheckCircle2Icon className="size-3.5 text-emerald-400 shrink-0" />
                    <span>{treatment}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Supported Brand Badges */}
        <div className="mt-12 max-w-4xl mx-auto pt-8 border-t border-white/10 text-center">
          <p className="text-xs uppercase tracking-wider font-mono text-neutral-400 mb-4">
        <div className="mt-10 sm:mt-12 max-w-4xl mx-auto pt-6 sm:pt-8 border-t border-white/10 text-center">
          <p className="text-xs uppercase tracking-wider font-mono text-neutral-400 mb-3 sm:mb-4">
            Factory Fluid & Scan Protocols Maintained For
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
            {POPULAR_BRANDS.map((brand) => (
              <span
                key={brand}
                className="px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white hover:border-white/20 transition-colors shadow-sm"
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-neutral-900/80 border border-white/10 text-[11px] sm:text-xs font-semibold text-neutral-300 hover:text-white hover:border-white/20 transition-colors shadow-sm"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      <BookingDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultService={dialogService}
      />
    </section>
  )
}


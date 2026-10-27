"use client"

import * as React from "react"
import Image from "next/image"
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

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(serviceTitle)
    setDialogOpen(true)
  }

  return (
    <section id="services" className="py-16 sm:py-24 bg-muted/30 relative border-t border-b border-border">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-2xs">
            <WrenchIcon className="size-3 text-primary" />
            <span>What We Do & Offer</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Comprehensive Auto Services
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base">
            Dealership equipment, certified mechanics, and straightforward estimates before we touch your car.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="group rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-2xs"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-muted">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-background/90 backdrop-blur-md text-foreground border border-border shadow-xs">
                      {service.badge}
                    </span>
                  </div>

                  {/* Price & Duration Pill */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-primary text-primary-foreground shadow-xs">
                      Starts {service.priceStarting}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <ClockIcon className="size-3 text-muted-foreground" />
                      <span>{service.duration}</span>
                    </span>
                    <span className="text-[11px] text-muted-foreground font-mono">Pueblo Bay</span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="pt-2 space-y-1.5 border-t border-border">
                    {service.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                        <CheckIcon className="size-3.5 text-primary shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions Footer - Dual CTA */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-4">
                <Button
                  onClick={() => handleBookService(service.title)}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs h-9 shadow-xs cursor-pointer"
                >
                  <CalendarDaysIcon className="size-3.5 mr-1" />
                  Book Bay
                </Button>

                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="w-full inline-flex items-center justify-center gap-1 h-9 rounded-md border border-border bg-background hover:bg-muted text-foreground text-xs font-medium transition-colors"
                >
                  <PhoneCallIcon className="size-3 text-primary" />
                  Call Hotline
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Repair Need Banner */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-foreground">
              Need a specialized repair or casa-alternative quote?
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Speak directly with our Pueblo de Oro master technician. We diagnose transmission, cooling, and electrical faults.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <PhoneCallIcon className="size-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>

            <a
              href={`https://viber.click/${BUSINESS_INFO.viberClean}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7360f2] hover:bg-[#604ee0] text-white font-semibold text-xs sm:text-sm shadow-sm transition-all"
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


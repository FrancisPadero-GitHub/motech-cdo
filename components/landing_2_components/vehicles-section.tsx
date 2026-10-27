"use client"

import * as React from "react"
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

  const activeVehicle = VEHICLE_TYPES[activeTab]

  const handleBookVehicle = (category: string) => {
    setDialogService(`Inspection & Service for ${category}`)
    setDialogOpen(true)
  }

  return (
    <section id="vehicles" className="py-16 sm:py-24 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-2xs">
            <CarIcon className="size-3 text-primary" />
            <span>Vehicles We Service</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Built for Every Make & Model
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base">
            Equipped with universal OBD-II diagnostic scanners, OEM fluid charts, and factory-grade torque specs.
          </p>
        </div>

        {/* Tab Buttons (Subtle Horizontal Scroll on Mobile) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none mb-8">
          {VEHICLE_TYPES.map((vehicle, index) => (
            <button
              key={vehicle.id}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 border ${
                activeTab === index
                  ? "bg-card text-foreground border-primary shadow-xs"
                  : "bg-muted/50 text-muted-foreground border-border hover:text-foreground hover:bg-muted"
              }`}
            >
              <span>{vehicle.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Card - High Impact, Less Text */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-border">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-primary/10 text-primary border border-primary/20">
                  {activeVehicle.badge}
                </span>
                <span className="text-xs text-muted-foreground font-mono">Pueblo de Oro Specialists</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                {activeVehicle.title}
              </h3>

              <p className="text-sm text-muted-foreground">
                {activeVehicle.tagline}
              </p>
            </div>

            {/* CTA Buttons in Active Category */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <Button
                onClick={() => handleBookVehicle(activeVehicle.title)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs h-10 px-5 shadow-xs cursor-pointer"
              >
                Book Inspection
              </Button>

              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-border bg-background hover:bg-muted text-foreground text-xs font-semibold transition-colors"
              >
                <PhoneCallIcon className="size-3.5 text-primary" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            {/* Common Models */}
            <div className="space-y-2.5">
              <h4 className="text-xs uppercase tracking-wider font-bold text-muted-foreground font-mono flex items-center gap-1.5">
                <TruckIcon className="size-3.5 text-primary" />
                Frequently Serviced Models
              </h4>
              <p className="text-xs sm:text-sm text-foreground font-medium bg-muted/40 p-3.5 rounded-xl border border-border leading-relaxed">
                {activeVehicle.models}
              </p>
            </div>

            {/* Popular Treatments */}
            <div className="space-y-2.5">
              <h4 className="text-xs uppercase tracking-wider font-bold text-muted-foreground font-mono flex items-center gap-1.5">
                <WrenchIcon className="size-3.5 text-primary" />
                Recommended Treatments
              </h4>
              <ul className="space-y-2">
                {activeVehicle.popularTreatments.map((treatment, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle2Icon className="size-3.5 text-emerald-600 shrink-0" />
                    <span>{treatment}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Supported Brand Badges */}
        <div className="mt-12 max-w-4xl mx-auto pt-8 border-t border-border text-center">
          <p className="text-xs uppercase tracking-wider font-mono text-muted-foreground mb-4">
            Factory Fluid & Scan Protocols Maintained For
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {POPULAR_BRANDS.map((brand) => (
              <span
                key={brand}
                className="px-3 py-1.5 rounded-lg bg-card border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-border transition-colors shadow-2xs"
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


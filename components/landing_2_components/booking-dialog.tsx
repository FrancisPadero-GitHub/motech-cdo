"use client"

import * as React from "react"
import confetti from "canvas-confetti"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BUSINESS_INFO } from "./types"
import {
  CalendarDaysIcon,
  CarIcon,
  CheckCircle2Icon,
  PhoneCallIcon,
  SparklesIcon,
  WrenchIcon,
} from "lucide-react"

interface BookingDialogProps {
  children?: React.ReactNode
  defaultService?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const SERVICE_OPTIONS = [
  "PMS & Oil Change",
  "Computer Diagnostics (OBD-II)",
  "Brake Inspection & Replacement",
  "Aircon Cleaning & Freon Recharge",
  "3D Wheel Alignment & Balancing",
  "Suspension & Underchassis Check",
  "Engine & Transmission Repair",
  "Battery Test & Replacement",
  "Other / General Inquiry",
]

export function BookingDialog({
  children,
  defaultService,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: BookingDialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen
  const setIsOpen = (value: boolean) => {
    if (isControlled && setControlledOpen) {
      setControlledOpen(value)
    } else {
      setInternalOpen(value)
    }
  }

  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    vehicle: "",
    service: defaultService || SERVICE_OPTIONS[0],
    date: "",
    notes: "",
  })

  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleOpenChange = (value: boolean) => {
    if (value && defaultService) {
      setFormData((prev) => ({ ...prev, service: defaultService }))
    }
    setIsOpen(value)
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    try {
      void confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#ef4444", "#dc2626", "#f97316", "#ffffff"],
      })
    } catch {
      // ignore
    }
  }

  const resetForm = () => {
    setIsSubmitted(false)
    setFormData({
      name: "",
      phone: "",
      vehicle: "",
      service: defaultService || SERVICE_OPTIONS[0],
      date: "",
      notes: "",
    })
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent className="w-[calc(100%-1.5rem)] sm:w-full max-w-lg bg-card border-border text-card-foreground p-4 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1.5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              <SparklesIcon className="size-3" />
              Priority Bay Reservation
            </span>
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
            >
              <PhoneCallIcon className="size-3 text-primary" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
          <DialogTitle className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
            Book Service Appointment
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-xs sm:text-sm">
            Lock in an express service bay at Motech Pueblo de Oro. Fast turnaround guaranteed.
          </DialogDescription>
        </DialogHeader>

        {isSubmitted ? (
          <div className="py-6 sm:py-8 text-center space-y-4">
            <div className="size-12 sm:size-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2Icon className="size-6 sm:size-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-foreground">Booking Request Received!</h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Thank you, <strong className="text-foreground">{formData.name || "Customer"}</strong>. Our Pueblo de Oro service advisor will call you at <strong className="text-foreground">{formData.phone || "your number"}</strong> to confirm your slot.
              </p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 text-xs font-bold transition-all shadow-xs"
              >
                <PhoneCallIcon className="size-3.5" />
                Call Directly: {BUSINESS_INFO.phone}
              </a>
              <Button
                variant="outline"
                size="sm"
                onClick={resetForm}
                className="border-border text-foreground hover:bg-muted text-xs h-10 sm:h-9"
              >
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Your Full Name</label>
                <Input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Juan dela Cruz"
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground text-sm sm:text-xs h-10 sm:h-9 focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Contact Number</label>
                <Input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="09XX-XXX-XXXX"
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground text-sm sm:text-xs h-10 sm:h-9 focus-visible:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground flex items-center gap-1">
                  <CarIcon className="size-3 text-primary" /> Vehicle Make & Model
                </label>
                <Input
                  required
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleInputChange}
                  placeholder="e.g. 2021 Toyota Hilux"
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground text-sm sm:text-xs h-10 sm:h-9 focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground flex items-center gap-1">
                  <WrenchIcon className="size-3 text-primary" /> Required Service
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full bg-background border border-border rounded-md text-foreground text-sm sm:text-xs h-10 sm:h-9 px-3 focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {SERVICE_OPTIONS.map((item) => (
                    <option key={item} value={item} className="bg-card text-foreground">
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-foreground flex items-center gap-1">
                <CalendarDaysIcon className="size-3 text-primary" /> Preferred Date
              </label>
              <Input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="bg-background border-border text-foreground text-sm sm:text-xs h-10 sm:h-9 focus-visible:ring-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-foreground">Issue Description / Special Requests</label>
              <Textarea
                rows={2}
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Mention any symptoms (e.g. squeaking brakes, weak aircon, check engine light)..."
                className="bg-background border-border text-foreground placeholder:text-muted-foreground text-sm sm:text-xs focus-visible:ring-primary resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <Button
                type="submit"
                className="w-full sm:flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm h-11 sm:h-10 shadow-xs shadow-primary/20 cursor-pointer justify-center"
              >
                Confirm Appointment Request
              </Button>
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-11 sm:h-10 px-4 rounded-md border border-border bg-background hover:bg-muted text-foreground text-xs font-semibold transition-colors"
              >
                <PhoneCallIcon className="size-3.5 text-primary" />
                Call Instead
              </a>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}


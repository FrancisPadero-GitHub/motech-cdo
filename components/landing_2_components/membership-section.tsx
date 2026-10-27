"use client"

import * as React from "react"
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
  return (
    <section id="membership" className="py-16 sm:py-24 bg-background relative overflow-hidden border-b border-border">
      {/* Subtle radial glow in the background */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-2xs">
            <SparklesIcon className="size-3 text-primary" />
            <span>Exclusive Member Savings</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Motech Membership Program
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base">
            Join once and enjoy year-round discounts on labor, parts, and consumables every visit — no points, no
            expiry, just straight savings.
          </p>
        </div>

        {/* Main card */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
            {/* Membership fee banner */}
            <div className="bg-gradient-to-r from-primary/90 to-primary p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-xl bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                  <BadgeCheckIcon className="size-7 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground/80 text-xs font-semibold uppercase tracking-wider">
                    Annual Membership Fee
                  </p>
                  <p className="text-primary-foreground font-extrabold text-3xl sm:text-4xl leading-none mt-0.5">
                    ₱300
                  </p>
                  <p className="text-primary-foreground/70 text-xs mt-1">
                    Same rate applies for membership renewal
                  </p>
                </div>
              </div>

              <BookingDialog>
                <Button
                  variant="secondary"
                  className="shrink-0 h-10 px-6 rounded-xl font-bold text-sm bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-md cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get Membership
                </Button>
              </BookingDialog>
            </div>

            {/* Discount breakdown */}
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono mb-5">
                Member Discount Breakdown
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {MEMBERSHIP_BENEFITS.map((benefit) => {
                  const Icon = benefit.icon
                  return (
                    <div
                      key={benefit.label}
                      className={`rounded-xl border p-5 space-y-3 transition-colors ${
                        benefit.highlight
                          ? "border-primary/30 bg-primary/5"
                          : "border-border bg-muted/30 hover:border-border/80"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`size-9 rounded-lg flex items-center justify-center ${
                            benefit.highlight ? "bg-primary/15" : "bg-muted"
                          }`}
                        >
                          <Icon
                            className={`size-4 ${benefit.highlight ? "text-primary" : "text-muted-foreground"}`}
                          />
                        </div>
                        {/* Discount badge */}
                        <span
                          className={`px-2.5 py-1 rounded-md text-sm font-extrabold tabular-nums ${
                            benefit.highlight
                              ? "bg-primary text-primary-foreground"
                              : "bg-foreground/10 text-foreground"
                          }`}
                        >
                          {benefit.discount} off
                        </span>
                      </div>

                      <div>
                        <p className="text-foreground font-bold text-sm leading-snug">{benefit.label}</p>
                        <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{benefit.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Fine print */}
              <p className="mt-6 text-[11px] text-muted-foreground/70 text-center leading-relaxed">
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


"use client"

import * as React from "react"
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

  const handleCopyAddress = () => {
    void navigator.clipboard.writeText(BUSINESS_INFO.address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="location" className="py-16 sm:py-24 bg-muted/30 relative border-t border-border">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-2xs">
            <MapPinIcon className="size-3 text-primary" />
            <span>Facility Location</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Visit Our Pueblo de Oro Workshop
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base">
            Easily accessible for drivers coming from Uptown CDO, Airport Road, Xavier Heights, and Masterson Avenue.
          </p>
        </div>

        {/* 2-Column Grid: Location Details + Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-md">
            <div className="space-y-6">
              {/* Address block */}
              <div className="space-y-2">
                <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground">
                  Physical Workshop Address
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-foreground">
                  {BUSINESS_INFO.address}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Landmark: {BUSINESS_INFO.landmark}
                </p>

                <div className="pt-2 flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyAddress}
                    className="border-border bg-background text-foreground hover:bg-muted text-xs h-8 shadow-2xs"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2Icon className="size-3 text-emerald-600 mr-1" />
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
                    className="inline-flex items-center gap-1 text-xs px-3 h-8 rounded-md bg-background border border-border text-foreground hover:border-primary/50 hover:bg-muted transition-colors shadow-2xs"
                  >
                    <NavigationIcon className="size-3 text-primary" />
                    <span>Get Directions</span>
                    <ExternalLinkIcon className="size-3 text-muted-foreground" />
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="space-y-2 pt-4 border-t border-border">
                <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <ClockIcon className="size-3.5 text-primary" />
                  Operating Hours
                </span>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-foreground">
                    <span>Monday – Saturday</span>
                    <span className="font-semibold text-foreground">8:00 AM – 5:00 PM</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Sunday</span>
                    <span>Closed (On-Call Viber Hotline)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Calling Hotline Card */}
            <div className="pt-4 border-t border-border space-y-3">
              <span className="text-xs font-mono uppercase text-muted-foreground block">
                Direct Contact Lines
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20 text-foreground hover:bg-primary/15 transition-colors group"
                >
                  <PhoneCallIcon className="size-4 text-primary shrink-0" />
                  <div className="text-left min-w-0">
                    <span className="block text-[10px] text-muted-foreground uppercase">Call Main Phone</span>
                    <span className="font-bold text-xs truncate block text-foreground">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>

                <a
                  href={`https://viber.click/${BUSINESS_INFO.viberClean}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#7360f2]/10 border border-[#7360f2]/20 text-foreground hover:bg-[#7360f2]/15 transition-colors group"
                >
                  <div className="size-2 rounded-full bg-[#7360f2] shrink-0" />
                  <div className="text-left min-w-0">
                    <span className="block text-[10px] text-muted-foreground uppercase">Viber Advisor</span>
                    <span className="font-bold text-xs truncate block text-foreground">{BUSINESS_INFO.viber}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="lg:col-span-7 rounded-2xl border border-border overflow-hidden bg-muted shadow-md relative min-h-[380px] lg:min-h-[460px]">
            <iframe
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Motech CDO Google Maps Location"
              className="w-full h-full opacity-95 hover:opacity-100 transition-all duration-300"
            />
            {/* Overlay quick chip */}
            <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-md border border-border rounded-lg px-3 py-2 text-xs text-foreground shadow-sm pointer-events-none">
              <p className="font-bold text-foreground">Motech Auto Care CDO</p>
              <p className="text-[11px] text-muted-foreground">Pueblo de Oro, Cagayan de Oro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


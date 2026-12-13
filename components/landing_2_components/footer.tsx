"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { BUSINESS_INFO } from "./types"
import {
  ClockIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneCallIcon,
} from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="dark border-t border-border bg-background text-muted-foreground text-xs pb-20 sm:pb-12">
    <footer className="dark border-t border-border bg-background text-muted-foreground text-xs pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-12">
      <div className="container mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-border">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="px-1 py-1 rounded-lg flex items-center justify-start shrink-0">
              <Image
                src="/motech_trans.png"
                alt="Motech Auto Care CDO"
                width={446}
                height={87}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm max-w-sm leading-relaxed">
              Pueblo de Oro&apos;s leading automotive care center for preventive maintenance, computerized diagnostics, brakes, air conditioning, and complete vehicle repairs.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="size-10 rounded-lg bg-white border border-white/20 flex items-center justify-center text-[#1877F2] hover:bg-white/90 transition-colors shadow-2xs"
                aria-label="Facebook Page"
              >
                {/* Facebook logo */}
                <svg role="img" viewBox="0 0 24 24" className="size-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={`https://viber.click/${BUSINESS_INFO.viberClean}`}
                target="_blank"
                rel="noreferrer"
                className="size-10 rounded-lg bg-white border border-white/20 flex items-center justify-center text-[#7360f2] hover:bg-white/90 transition-colors shadow-2xs"
                aria-label="Viber Channel"
              >
                {/* Viber - using MessageCircle for a clean, reliable render */}
                <MessageCircleIcon className="size-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-foreground font-bold text-xs uppercase tracking-wider font-mono">
              Quick Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Services & Pricing
                </a>
              </li>
              <li>
                <a href="#vehicles" className="hover:text-primary transition-colors">
                  Vehicles We Service
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-primary transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-primary transition-colors">
                  Pueblo de Oro Location & Map
                </a>
              </li>
              <li>
                <Link href="/landing_1" className="text-muted-foreground/80 hover:text-foreground transition-colors text-[11px]">
                  Switch to Industrial Design (Landing 1)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Hotline & Location */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-foreground font-bold text-xs uppercase tracking-wider font-mono">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-bold text-sm"
              >
                <PhoneCallIcon className="size-4 text-primary shrink-0" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>

              <a
                href={`https://viber.click/${BUSINESS_INFO.viberClean}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="size-2 rounded-full bg-[#7360f2] shrink-0" />
                <span>Viber: {BUSINESS_INFO.viber}</span>
              </a>

              <div className="flex items-start gap-2 pt-1 text-muted-foreground">
                <MapPinIcon className="size-4 text-muted-foreground/70 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <ClockIcon className="size-4 text-muted-foreground/70 shrink-0" />
                <span>{BUSINESS_INFO.openingHours.weekdays}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-muted-foreground/80 text-[11px]">
          <p>© {currentYear} {BUSINESS_INFO.name} ({BUSINESS_INFO.branch}). All rights reserved.</p>
          <p>Cagayan De Oro City, Misamis Oriental, Philippines</p>
        </div>
      </div>
    </footer>
  )
}

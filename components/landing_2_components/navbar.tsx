"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import { BUSINESS_INFO } from "./types"
import {
  CalendarDaysIcon,
  ClockIcon,
  MapPinIcon,
  MenuIcon,
  PhoneCallIcon,
  XIcon,
} from "lucide-react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Vehicles We Service", href: "#vehicles" },
    { label: "FAQs", href: "#faqs" },
    { label: "Location & Map", href: "#location" },
  ]

  return (
    <header className="dark sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top micro-bar - solid primary background */}
      <div className="bg-primary text-primary-foreground text-xs font-bold border-b border-primary-foreground/10 py-1.5 px-4 hidden sm:block">
      <div className="bg-primary text-primary-foreground text-xs font-bold border-b border-primary-foreground/10 py-1.5 px-3 sm:px-4 hidden sm:block">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] font-mono">
          <div className="flex items-center gap-3 sm:gap-4 text-[11px] font-mono">
            <span className="flex items-center gap-1.5 text-primary-foreground font-medium">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Service Bays Open</span>
            </span>
            <span className="text-primary-foreground/30">|</span>
            <span className="flex items-center gap-1 text-primary-foreground/70">
            <span className="text-primary-foreground/30 hidden md:inline">|</span>
            <span className="hidden md:flex items-center gap-1 text-primary-foreground/80">
              <ClockIcon className="size-3" />
              <span>Mon – Sat: 8:00 AM – 5:00 PM</span>
            </span>
            <span className="text-primary-foreground/30">|</span>
            <span className="flex items-center gap-1 text-primary-foreground/70">
            <span className="flex items-center gap-1 text-primary-foreground/80">
              <MapPinIcon className="size-3" />
              <span>Pueblo de Oro, CDO</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-primary-foreground/60">Direct Hotline:</span>
          <div className="flex items-center gap-2 sm:gap-4 text-xs">
            <span className="text-primary-foreground/70 hidden lg:inline">Direct Hotline:</span>
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-1.5 font-bold text-primary-foreground hover:text-primary-foreground/80 transition-colors tracking-wide"
            >
              <PhoneCallIcon className="size-3" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar - dark background token */}
      <div
        className={`w-full border-b transition-all duration-200 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-border shadow-md"
            : "bg-background/90 backdrop-blur-md border-border/60"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 py-2">
        <div className="container mx-auto flex items-center justify-between px-3 sm:px-6 py-2">
          {/* Logo */}
          <Link href="/landing_2" className="flex items-center gap-3.5 group shrink-0">
            <div className=" px-1 py-1 sm:px-5 sm:py-1 rounded-lg flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:brightness-110">
          <Link href="/landing_2" className="flex items-center gap-2 sm:gap-3.5 group shrink-0">
            <div className="px-1 py-1 rounded-lg flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:brightness-110">
              <Image
                src="/motech_trans.png"
                alt="motech logo"
                width={446}
                height={87}
                className="h-8 sm:h-10 w-auto object-contain"
                className="h-7 sm:h-9 md:h-10 w-auto object-contain"
                priority
              />
            </div>
            <span className="hidden md:inline-block text-[11px] uppercase font-mono tracking-widest text-muted-foreground border-l border-border pl-3 py-1">
              Pueblo CDO
            </span>
          </Link>

          {/* Nav links (Services, Vehicles We Service, FAQs, Location) */}
          <nav className="hidden lg:flex items-center gap-7">
          {/* Nav links (Services, Vehicles We Service, FAQs, Location) - visible on lg+ */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-primary after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Area: Prominent Phone Call & Book Button */}
          <div className="hidden sm:flex items-center gap-3">
          {/* Action Area: Desktop Phone Call & Book Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-card border border-border text-foreground hover:border-primary/50 hover:bg-muted transition-all text-xs font-semibold group shadow-2xs"
            >
              <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <PhoneCallIcon className="size-3.5" />
              </div>
              <div className="text-left leading-tight">
                <span className="block text-[9px] uppercase tracking-wider text-muted-foreground">Call Workshop</span>
                <span className="font-bold text-xs">{BUSINESS_INFO.phone}</span>
              </div>
            </a>

            <BookingDialog>
              <Button
                size="sm"
                className="h-10 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs shadow-sm shadow-primary/25 cursor-pointer"
              >
                <CalendarDaysIcon className="size-3.5 mr-1.5" />
                Book Bay
              </Button>
            </BookingDialog>
          </div>

          {/* Mobile Right: Direct Phone Button & Hamburger Menu */}
          <div className="flex sm:hidden items-center gap-2">
          {/* Tablet & Mobile Right Action Bar (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              aria-label="Call Motech CDO"
              className="inline-flex items-center justify-center size-9 rounded-lg bg-primary text-primary-foreground shadow-xs"
              className="inline-flex items-center justify-center size-9 rounded-lg bg-primary text-primary-foreground shadow-xs active:scale-95 transition-transform"
            >
              <PhoneCallIcon className="size-4" />
            </a>

            <BookingDialog>
              <Button
                size="sm"
                className="hidden sm:inline-flex h-9 px-3 rounded-lg bg-card border border-border text-foreground hover:bg-muted font-semibold text-xs"
              >
                <CalendarDaysIcon className="size-3.5 mr-1.5 text-primary" />
                Book Bay
              </Button>
            </BookingDialog>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="size-9 rounded-lg border border-border bg-muted flex items-center justify-center text-foreground"
              className="size-9 rounded-lg border border-border bg-muted flex items-center justify-center text-foreground active:scale-95 transition-transform cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <XIcon className="size-4" /> : <MenuIcon className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu - dark surface via bg-card */}
        {/* Mobile / Tablet dropdown menu (< lg) */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card px-4 pt-3 pb-5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg">
          <div className="lg:hidden border-t border-border bg-card px-4 pt-3 pb-5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                  className="px-3 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-border flex flex-col gap-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-muted border border-border text-foreground font-semibold text-sm"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-muted border border-border text-foreground font-semibold text-sm active:bg-muted/80 transition-colors"
              >
                <PhoneCallIcon className="size-4 text-primary" />
                Call Hotline: {BUSINESS_INFO.phone}
              </a>

              <BookingDialog>
                <Button
                  className="w-full py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <CalendarDaysIcon className="size-4 mr-2" />
                  Book Service Bay
                </Button>
              </BookingDialog>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

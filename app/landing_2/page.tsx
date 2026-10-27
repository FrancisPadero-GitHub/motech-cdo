import type { Metadata } from "next"
import { Navbar } from "@/components/landing_2_components/navbar"
import { HeroSection } from "@/components/landing_2_components/hero-section"
import { ServicesSection } from "@/components/landing_2_components/services-section"
import { VehiclesSection } from "@/components/landing_2_components/vehicles-section"
import { LocationMapSection } from "@/components/landing_2_components/location-map-section"
import { FAQSection } from "@/components/landing_2_components/faq-section"
import { MembershipSection } from "@/components/landing_2_components/membership-section"
import { CtaBanner } from "@/components/landing_2_components/cta-banner"
import { Footer } from "@/components/landing_2_components/footer"
import { FloatingCallBar } from "@/components/landing_2_components/floating-call-bar"

export const metadata: Metadata = {
  title: "Motech CDO | Complete Auto Care in Pueblo de Oro | Call 0953-564-4211",
  description:
    "Dealership-grade auto maintenance, computer diagnostics, brake repairs, and PMS in Cagayan De Oro. Fast turnaround and direct on-call booking.",
}

export default function Landing2Page() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Navbar with Services, Vehicles We Service, FAQs, and Main Phone Number */}
      <Navbar />

      {/* Hero Section: Subtle, less text, high CTA focus */}
      <HeroSection />

      {/* What We Do & Offer: Services grid with dual CTAs */}
      <ServicesSection />

      {/* Membership Program: Annual ₱300 fee with labor, lubes/tires/batteries/oils, and parts discounts */}
      <MembershipSection />

      {/* Vehicles We Service: Pick-ups, SUVs, Sedans, Vans, Fleet Accounts */}
      <VehiclesSection />

      {/* Retained Location & Map: Interactive map, landmarks, one-click directions & call */}
      <LocationMapSection />

      {/* FAQ Section: Streamlined questions with immediate call fallback */}
      <FAQSection />

      {/* Pre-footer high-impact CTA banner */}
      <CtaBanner />

      {/* Subtle modern footer */}
      <Footer />

      {/* Persistent floating call & booking trigger (always present) */}
      <FloatingCallBar />
    </main>
  )
}

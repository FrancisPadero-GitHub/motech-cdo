import { SetRouteTheme } from "@/components/theme-provider"
import { Navbar } from "@/components/landing_1_components/navbar"
import { HeroSection } from "@/components/landing_1_components/hero-section"
import { QuickContactBar } from "@/components/landing_1_components/quick-contact-bar"
import { ServicesSection } from "@/components/landing_1_components/services-section"
import { PackagesSection } from "@/components/landing_1_components/packages-section"
import { WhyChooseUsSection } from "@/components/landing_1_components/why-choose-us"
import { WorkflowProcessSection } from "@/components/landing_1_components/workflow-process"
import { ReviewsSection } from "@/components/landing_1_components/reviews-section"
import { LocationContactSection } from "@/components/landing_1_components/location-contact-section"
import { FAQSection } from "@/components/landing_1_components/faq-section"
import { Footer } from "@/components/landing_1_components/footer"
import { FloatingQuickActions } from "@/components/landing_1_components/floating-quick-actions"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <SetRouteTheme theme="dark" />
      <Navbar />
      <HeroSection />
      <QuickContactBar />
      <ServicesSection />
      <PackagesSection />
      <WhyChooseUsSection />
      <WorkflowProcessSection />
      <ReviewsSection />
      <LocationContactSection />
      <FAQSection />
      <Footer />
      <FloatingQuickActions />
    </main>
  )
}

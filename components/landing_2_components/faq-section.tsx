"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { BookingDialog } from "./booking-dialog"
import type { FAQItem } from "./types"
import { BUSINESS_INFO } from "./types"
import { HelpCircleIcon, PhoneCallIcon, SparklesIcon } from "lucide-react"

const FAQ_LIST: FAQItem[] = [
  {
    question: "Do I need to make an appointment or can I walk in?",
    answer: "Walk-ins are always welcome during working hours (Mon–Sat, 8:00 AM – 5:00 PM). However, calling or booking in advance reserves an express service bay and ensures zero queue time upon arrival.",
  },
  {
    question: "How long does a standard PMS (Oil Change) take?",
    answer: "Standard PMS is completed within 45 to 60 minutes. You can relax in our air-conditioned customer lounge with free Wi-Fi and complimentary coffee while watching our technicians work.",
  },
  {
    question: "What brands of motor oils and parts do you supply?",
    answer: "We carry 100% genuine top-tier oils including Mobil 1, Motul, Shell Helix, and Castrol, paired with OEM-spec filters matching Toyota, Ford, Mitsubishi, Honda, and other major brands.",
  },
  {
    question: "Is there a warranty on your maintenance and repairs?",
    answer: "Yes. All service jobs and parts installed at Motech CDO come with our standard 6-month or 10,000-km warranty covering both parts and workmanship.",
  },
  {
    question: "How much cheaper is Motech compared to dealership casa rates?",
    answer: "Our rates are typically 40% to 50% lower than casa dealerships for identical OEM-grade fluids and computerized diagnostic procedures, with complete price transparency before work begins.",
  },
]

export function FAQSection() {
  const containerRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const yParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const scaleParallax = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1])

  return (
    <section
      ref={containerRef}
      id="faqs"
      className="py-16 sm:py-24 bg-neutral-950 text-white relative overflow-hidden border-b border-neutral-800/80"
    >
      {/* Unique Precision Car Parallax Backdrop - Zero White Wash */}
      <motion.div
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/car_faq_bg.jpg"
          alt="Automotive Diagnostic Questions"
          fill
          priority
          quality={95}
          className="object-cover object-center opacity-85 filter contrast-115 brightness-95"
        />
        {/* Dark studio scrims matching hero-section - full car visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/50 to-neutral-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-950/20 via-neutral-950/50 to-neutral-950/85" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-neutral-200 shadow-md">
            <HelpCircleIcon className="size-3 text-primary" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Frequently Asked Questions
          </h2>

          <p className="text-neutral-300 text-sm">
            Quick answers about booking, warranties, and bringing your car to Pueblo de Oro.
          </p>
        </div>

        {/* Accordion with Frosted Dark Glass */}
        <div className="rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-5 sm:p-8 shadow-2xl">
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQ_LIST.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-white/10 last:border-b-0"
              >
                <AccordionTrigger className="text-left text-xs sm:text-base font-semibold text-white hover:text-red-400 py-3.5 sm:py-4 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-neutral-300 leading-relaxed pb-3.5 sm:pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Immediate Call Fallback Banner */}
        <div className="mt-6 sm:mt-8 rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 text-center sm:text-left shadow-xl">
          <div className="space-y-1">
            <h4 className="text-sm sm:text-base font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
              <SparklesIcon className="size-4 text-primary" />
              Have an issue not listed here?
            </h4>
            <p className="text-xs text-neutral-300">
              Skip typing and speak directly with our Pueblo de Oro service advisor now.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PhoneCallIcon className="size-3.5" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>

            <BookingDialog>
              <Button
                variant="outline"
                size="sm"
                className="w-full sm:w-auto justify-center border-white/20 bg-neutral-800/80 text-white hover:bg-neutral-800 text-xs h-10 cursor-pointer shadow-sm"
              >
                Book Bay
              </Button>
            </BookingDialog>
          </div>
        </div>
      </div>
    </section>
  )
}



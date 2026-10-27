"use client"

import * as React from "react"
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
  return (
    <section id="faqs" className="py-16 sm:py-24 bg-background relative border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-2xs">
            <HelpCircleIcon className="size-3 text-primary" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>

          <p className="text-muted-foreground text-sm">
            Quick answers about booking, warranties, and bringing your car to Pueblo de Oro.
          </p>
        </div>

        {/* Accordion */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-md">
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQ_LIST.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border last:border-b-0"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-foreground hover:text-primary py-4 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Immediate Call Fallback Banner */}
        <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xs">
          <div className="space-y-1">
            <h4 className="text-sm sm:text-base font-bold text-foreground flex items-center justify-center sm:justify-start gap-1.5">
              <SparklesIcon className="size-4 text-primary" />
              Have an issue not listed here?
            </h4>
            <p className="text-xs text-muted-foreground">
              Skip typing and speak directly with our Pueblo de Oro service advisor now.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-xs transition-all"
            >
              <PhoneCallIcon className="size-3.5" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>

            <BookingDialog>
              <Button
                variant="outline"
                size="sm"
                className="border-border bg-card text-foreground hover:bg-muted text-xs h-9 cursor-pointer shadow-2xs"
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


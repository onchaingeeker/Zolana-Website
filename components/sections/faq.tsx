"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I earn rewards with Zolana?",
    answer: "Simply hold Zolana tokens in your wallet. Rewards are automatically distributed to all holders based on their holdings. The more you hold, the more you earn.",
  },
  {
    question: "How often are rewards distributed?",
    answer: "Rewards are distributed regularly according to our transparent schedule. You can track all distributions on the blockchain.",
  },
  {
    question: "Is there a minimum holding requirement?",
    answer: "No, there's no minimum holding requirement. All holders, regardless of the amount, are eligible for rewards.",
  },
  {
    question: "How secure is Zolana?",
    answer: "Zolana is built on proven blockchain technology and undergoes regular security audits. All smart contracts are transparent and verifiable.",
  },
  {
    question: "Can I trade Zolana tokens?",
    answer: "Yes, Zolana tokens are fully tradeable. However, holding tokens allows you to continue earning rewards over time.",
  },
  {
    question: "What makes Zolana different from other reward tokens?",
    answer: "Zolana focuses on transparency, security, and long-term value creation. Our reward system is simple, automatic, and designed for sustainable growth.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about Zolana rewards
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}


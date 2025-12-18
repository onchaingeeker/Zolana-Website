import { Hero } from "@/components/sections/hero"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Features } from "@/components/sections/features"
import { UseCases } from "@/components/sections/use-cases"
import { SocialProof } from "@/components/sections/social-proof"
import { SecurityStrip } from "@/components/sections/security-strip"
import { PricingPreview } from "@/components/sections/pricing-preview"
import { FAQ } from "@/components/sections/faq"
import { FinalCTA } from "@/components/sections/final-cta"

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <UseCases />
      <SocialProof />
      <SecurityStrip />
      <PricingPreview />
      <FAQ />
      <FinalCTA />
    </>
  )
}


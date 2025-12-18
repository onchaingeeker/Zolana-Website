"use client"

import { motion } from "framer-motion"
import { Wallet, Coins, TrendingUp } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Hold Zolana",
    description: "Acquire and hold $Zolana tokens in your wallet. The more you hold, the greater your rewards potential.",
    icon: Wallet,
  },
  {
    number: "02",
    title: "Earn Rewards",
    description: "Automatically earn Zcash rewards based on your holdings. Rewards are distributed regularly to all holders.",
    icon: Coins,
  },
  {
    number: "03",
    title: "Grow Your Portfolio",
    description: "Watch your rewards compound over time. The longer you hold, the more you earn through our reward system.",
    icon: TrendingUp,
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple, transparent rewards system that grows with your holdings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-card border rounded-lg p-8 h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-4xl font-bold text-muted-foreground/20">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, Users, Building2 } from "lucide-react"

const useCases = [
  {
    id: "holders",
    label: "Long-term Holders",
    icon: Wallet,
    title: "Passive Income Generation",
    description: "Earn consistent rewards simply by holding Zolana tokens. Perfect for investors seeking passive income streams in the crypto space.",
    benefits: [
      "Automatic reward distribution",
      "Compound your holdings over time",
      "No active trading required",
    ],
  },
  {
    id: "traders",
    label: "Active Traders",
    icon: TrendingUp,
    title: "Enhanced Trading Rewards",
    description: "Maximize your trading strategy with additional rewards on top of your trading gains. Hold Zolana to earn while you trade.",
    benefits: [
      "Rewards on top of trading profits",
      "Flexible holding strategies",
      "Real-time reward tracking",
    ],
  },
  {
    id: "communities",
    label: "Communities",
    icon: Users,
    title: "Community Incentives",
    description: "Build and reward your community with Zolana. Distribute tokens to members and let them earn rewards automatically.",
    benefits: [
      "Community reward programs",
      "Transparent distribution",
      "Scalable incentive models",
    ],
  },
  {
    id: "enterprises",
    label: "Enterprises",
    icon: Building2,
    title: "Corporate Rewards",
    description: "Implement Zolana as part of your corporate rewards program. Offer employees and partners a modern, blockchain-based incentive system.",
    benefits: [
      "Enterprise-grade security",
      "Customizable reward structures",
      "Compliance-ready infrastructure",
    ],
  },
]

export function UseCases() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Use Cases</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Zolana rewards work for everyone, from individual holders to large organizations
          </p>
        </div>

        <Tabs defaultValue="holders" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
            {useCases.map((useCase) => (
              <TabsTrigger key={useCase.id} value={useCase.id} className="text-sm">
                {useCase.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {useCases.map((useCase, index) => {
            const Icon = useCase.icon
            return (
              <TabsContent key={useCase.id} value={useCase.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{useCase.title}</CardTitle>
                        </div>
                      </div>
                      <CardDescription className="text-base">
                        {useCase.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {useCase.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-start gap-3">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </section>
  )
}


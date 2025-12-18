"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Lock, BarChart3, Users, Globe } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Secure & Audited",
    description: "Built on proven blockchain technology with regular security audits to ensure your assets are protected.",
  },
  {
    icon: Zap,
    title: "Fast Transactions",
    description: "Experience lightning-fast reward distributions and transactions powered by efficient blockchain infrastructure.",
  },
  {
    icon: Lock,
    title: "Transparent Rewards",
    description: "All reward calculations and distributions are transparent and verifiable on the blockchain.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track your rewards, holdings, and performance with comprehensive analytics and reporting tools.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Join a growing community of holders who believe in the future of reward-based tokenomics.",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Access Zolana rewards from anywhere in the world, 24/7, with no geographical restrictions.",
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Zolana</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for trust, transparency, and long-term value creation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


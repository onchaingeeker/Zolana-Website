import { Shield, Lock, CheckCircle2 } from "lucide-react"

const securityFeatures = [
  { icon: Shield, text: "Smart Contract Audited" },
  { icon: Lock, text: "Multi-Signature Wallets" },
  { icon: CheckCircle2, text: "Transparent & Verifiable" },
]

export function SecurityStrip() {
  return (
    <section className="py-12 bg-muted/50 border-y">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


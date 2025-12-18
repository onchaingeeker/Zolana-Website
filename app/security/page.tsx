import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, CheckCircle2, FileText } from "lucide-react"

const securityFeatures = [
  {
    icon: Shield,
    title: "Smart Contract Audits",
    description: "Regular security audits by leading blockchain security firms ensure the integrity of our smart contracts.",
  },
  {
    icon: Lock,
    title: "Multi-Signature Wallets",
    description: "All critical operations require multiple signatures, providing an additional layer of security.",
  },
  {
    icon: CheckCircle2,
    title: "Transparent & Verifiable",
    description: "All transactions and reward distributions are transparent and verifiable on the blockchain.",
  },
  {
    icon: FileText,
    title: "Compliance Ready",
    description: "Built with compliance in mind, following industry best practices and regulatory guidelines.",
  },
]

export default function SecurityPage() {
  return (
    <div className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Security & Trust</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Your security is our top priority. Zolana is built with institutional-grade security measures.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <Icon className="h-8 w-8 text-primary mb-4" />
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Security Reports</CardTitle>
              <CardDescription>
                Access our latest security audit reports and compliance documentation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                All security documentation is available upon request. Contact us for access to audit reports and compliance certificates.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}


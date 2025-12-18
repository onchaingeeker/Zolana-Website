import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Lock, BarChart3 } from "lucide-react"

export default function ProductPage() {
  return (
    <div className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Product Overview</h1>
          <p className="text-xl text-muted-foreground mb-12">
            $Zolana – Zcash Rewards Token turns loyalty into profit. The more you hold, the more you earn.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-4" />
                <CardTitle>Secure & Audited</CardTitle>
                <CardDescription>
                  Built on proven blockchain technology with regular security audits.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Zap className="h-8 w-8 text-primary mb-4" />
                <CardTitle>Fast & Efficient</CardTitle>
                <CardDescription>
                  Lightning-fast reward distributions powered by efficient infrastructure.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Lock className="h-8 w-8 text-primary mb-4" />
                <CardTitle>Transparent</CardTitle>
                <CardDescription>
                  All reward calculations are transparent and verifiable on-chain.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-4" />
                <CardTitle>Analytics</CardTitle>
                <CardDescription>
                  Comprehensive analytics and reporting tools for tracking your rewards.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


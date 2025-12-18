export default function DocsPage() {
  return (
    <div className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Documentation</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Comprehensive guides and API documentation for Zolana.
          </p>

          <div className="space-y-8">
            <div className="border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
              <p className="text-muted-foreground mb-4">
                Learn how to get started with Zolana rewards.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Setting up your wallet</li>
                <li>Acquiring Zolana tokens</li>
                <li>Understanding reward distribution</li>
              </ul>
            </div>

            <div className="border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">API Reference</h2>
              <p className="text-muted-foreground mb-4">
                Complete API documentation for developers.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Authentication</li>
                <li>Reward endpoints</li>
                <li>Webhook integration</li>
              </ul>
            </div>

            <div className="border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Security</h2>
              <p className="text-muted-foreground mb-4">
                Security best practices and audit reports.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Smart contract audits</li>
                <li>Security guidelines</li>
                <li>Reporting vulnerabilities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


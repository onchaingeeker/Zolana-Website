export default function AboutPage() {
  return (
    <div className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Zolana</h1>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-8">
              $Zolana – Zcash Rewards Token turns loyalty into profit. The more you hold, the more you earn.
            </p>
            <p className="text-muted-foreground mb-6">
              Zolana was created with a simple mission: to reward long-term holders and create sustainable value in the crypto ecosystem. We believe that loyalty should be rewarded, and our tokenomics reflect this core principle.
            </p>
            <p className="text-muted-foreground mb-6">
              Built on proven blockchain technology, Zolana combines transparency, security, and innovation to deliver a rewards system that works for everyone—from individual holders to large organizations.
            </p>
            <h2 className="text-2xl font-semibold mt-8 mb-4">Our Values</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
              <li>Transparency in all operations</li>
              <li>Security as a top priority</li>
              <li>Long-term value creation</li>
              <li>Community-driven growth</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}


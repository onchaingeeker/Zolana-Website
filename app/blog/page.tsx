import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const blogPosts = [
  {
    slug: "getting-started",
    title: "Getting Started with Zolana Rewards",
    description: "Learn how to start earning rewards with Zolana tokens.",
    date: "December 2024",
  },
  {
    slug: "understanding-rewards",
    title: "Understanding Zolana Reward Distribution",
    description: "A deep dive into how Zolana rewards are calculated and distributed.",
    date: "December 2024",
  },
  {
    slug: "security-best-practices",
    title: "Security Best Practices for Token Holders",
    description: "Essential security tips for protecting your Zolana holdings.",
    date: "November 2024",
  },
]

export default function BlogPage() {
  return (
    <div className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Latest updates, guides, and insights from the Zolana team.
          </p>

          <div className="space-y-6">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{post.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}


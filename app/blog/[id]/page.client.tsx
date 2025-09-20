"use client"

import Link from "next/link"
import Image from "next/image"
import Header from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Clock, Calendar, Share2, BookOpen } from "lucide-react"
import { formatDate, getReadingTime } from "@/lib/utils"
import ReactMarkdown from "react-markdown" 
import type { Blog } from "@/lib/types"

interface BlogPageClientProps {
   blog: Partial<Blog> & {
    id: string
    title: string
    content: string
    image_url: string
    created_at: string
  }
}

export function BlogPageClient({ blog }: BlogPageClientProps) {
  const readingTime = getReadingTime(blog.content)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Article Header */}
        <article className="space-y-8">
          <header className="space-y-6">
            {/* Featured Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
              <Image
                src={blog.image_url || "/placeholder.svg?height=400&width=800"}
                alt={blog.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <Badge className="absolute top-4 left-4 bg-primary/90 text-primary-foreground">AI Generated</Badge>
            </div>

            {/* Title and Meta */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-balance leading-tight">{blog.title}</h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(blog.created_at)}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {readingTime} min read
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  Blog Post
                </div>
              </div>

              {/* Share Button */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: blog.title,
                        url: window.location.href,
                      })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                    }
                  }}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </header>

          {/* Article Content */}
          <Card className="border-border">
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="text-3xl font-bold text-foreground mb-4 mt-8 first:mt-0">{children}</h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-2xl font-semibold text-foreground mb-3 mt-6">{children}</h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">{children}</h3>
                    ),
                    p: ({ children }) => <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>,
                    ul: ({ children }) => (
                      <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-1">{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-1">{children}</ol>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-4">
                        {children}
                      </blockquote>
                    ),
                    code: ({ children }) => (
                      <code className="bg-muted px-1 py-0.5 rounded text-sm font-mono">{children}</code>
                    ),
                    pre: ({ children }) => (
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto my-4">{children}</pre>
                    ),
                    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        className="text-primary hover:text-accent transition-colors underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {children}
                      </a>
                    ),
                  }}
                >
                  {blog.content}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="border-border bg-muted/30">
            <CardContent className="p-6 text-center space-y-4">
              <h3 className="text-xl font-semibold">Want to create your own blog post?</h3>
              <p className="text-muted-foreground">Generate professional content with AI in just a few clicks.</p>
              <Link href="/">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Create New Post
                </Button>
              </Link>
            </CardContent>
          </Card>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              Built with <span className="text-primary font-medium">Next-Blogger-AI</span> • Powered by OpenRouter &
              Supabase
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

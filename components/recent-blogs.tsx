"use client"

import { useState, useEffect } from "react"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, ArrowRight } from "lucide-react" 

interface Blog {
  id: string
  title: string
  content: string
  image_url: string
  created_at: string
}

export default function RecentBlogs() {
  const [blog, setBlog] = useState<Blog[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("blogs")
    if (saved) {
      setBlog(JSON.parse(saved))
    }
  }, [])

  if (!blog || blog.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto max-w-md space-y-4">
          <div className="h-24 w-24 mx-auto rounded-full bg-muted flex items-center justify-center">
            <ArrowRight className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No blog posts yet</h3>
          <p className="text-muted-foreground">
            Generate your first blog post using the form above to get started.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Recent Blog Posts</h2>
        <p className="text-muted-foreground mt-2">Explore the latest AI-generated content</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {blog.slice(-6).reverse().map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.id}?title=${encodeURIComponent( 
              blog.title 
            )}&image=${encodeURIComponent(blog.image_url)}&content=${encodeURIComponent(
              blog.content 
            )}`} 
          >
            <Card className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-200 hover:shadow-lg">
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={blog.image_url || "/placeholder.svg?height=200&width=400"}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-200 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground">AI Generated</Badge>
              </div>

              <CardContent className="p-4 space-y-3">
                <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">{blog.title}</h3>

                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  {new Date(blog.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>

                <div className="flex items-center text-sm text-primary font-medium group-hover:text-primary/80">
                  Read more
                  <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

 

interface BlogPageProps {
  params: {
    id: string
  }
  searchParams: { title?: string; image?: string; content?: string }
}

export async function generateMetadata({ searchParams }: BlogPageProps) {
  const { title, image, content } = searchParams

  if (!title || !content) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    }
  }

  return {
    title: `${title} | Next-Blogger-AI`,
    description: content.substring(0, 160) + "...",
    openGraph: {
      title,
      description: content.substring(0, 160) + "...",
      images: [image || "/placeholder.svg?height=400&width=800"],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: content.substring(0, 160) + "...",
      images: [image || "/placeholder.svg?height=400&width=800"],
    },
  }
}





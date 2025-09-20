"use client"

import { toast } from "sonner"
import { useFormStatus } from "react-dom"
import { createCompletion } from "@/app/actions"
import { SignInButton, SignedIn, SignedOut } from "@clerk/nextjs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Sparkles, Loader2 } from "lucide-react"

export default function Form() {
  async function action(formData: FormData) {
    const prompt = formData.get("prompt")
    if (!prompt) {
      toast.error("Please enter a topic for your blog post.")
      return
    }

    const { error } = await createCompletion(prompt as string)
    if (error) {
      toast.error(error)
    } else {
      // Save generated blog into localStorage
      const blogs = JSON.parse(localStorage.getItem("blogs") || "[]")
      blogs.push({
        id: Date.now().toString(),
        title: prompt,
        content: "Generated content", // updated automatically in redirect
        image_url: "/placeholder.svg",
        created_at: new Date().toISOString(),
      })
      localStorage.setItem("blogs", JSON.stringify(blogs))
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-balance">
            Ship Quick with <span className="text-primary">Next-Blogger-AI</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty">
            Generate professional blog posts with AI in seconds. Just describe your topic and watch the magic happen.
          </p>
        </div>

        <form action={action} className="space-y-4">
          <div className="relative">
            <Input
              name="prompt"
              placeholder="What should I write about? (e.g., 'The future of web development')"
              className="h-12 pl-4 pr-12 text-base bg-card border-border focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
          <SubmitButton />
        </form>

        <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span>AI-Powered</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
            <span>SEO Optimized</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="h-2 w-2 rounded-full bg-purple-500"></div>
            <span>Ready to Publish</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <>
      <SignedIn>
        <Button
          size="lg"
          type="submit"
          disabled={pending}
          className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {pending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating your blog post...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Blog Post
            </>
          )}
        </Button>
      </SignedIn>

      <SignedOut>
        <SignInButton mode="modal">
          <Button
            size="lg"
            type="button"
            variant="outline"
            className="w-full h-12 text-base font-medium border-border hover:bg-muted bg-transparent"
          >
            Sign in to start generating
          </Button>
        </SignInButton>
      </SignedOut>
    </>
  )
}

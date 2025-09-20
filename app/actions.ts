"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { auth } from "@clerk/nextjs/server"

const OPENROUTER_API_KEY = process.env.DEEPSEEK_API_KEY! // Using same env var for now
const BASE_URL = "https://openrouter.ai/api/v1"

// Unsplash API setup
const NEXT_PUBLIC_UNSPLASH_ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY!
const UNSPLASH_URL = "https://api.unsplash.com/photos/random"

export async function createCompletion(prompt: string) {
  if (!prompt) {
    return { error: "Prompt is required" }
  }

  const { userId } = auth()
  if (!userId) {
    return { error: "User is not logged in" }
  }

  const messages: any = [ 
    {
      role: "user",
      content: `Write a professional blog post around 300-400 words about the following topic: "${prompt}". 

Structure it with:
- An engaging title
- A compelling introduction
- 2-3 main points with detailed explanations
- A strong conclusion
- Use markdown formatting for headers, bold text, and lists where appropriate

Make it informative, engaging, and well-structured for online reading.`,
    },
  ]

  const completionRes = await fetch(`${BASE_URL}/chat/completions`, { 
    method: "POST", 
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`, 
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      "X-Title": "Next-Blogger-AI",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek/deepseek-chat-v3.1:free", 
      messages,
    }), 
  })

  if (!completionRes.ok) {
    const text = await completionRes.text().catch(() => "")
    console.error("OpenRouter API error:", completionRes.status, text)
    return { error: `OpenRouter error: ${completionRes.status} ${text}` }
  }

  let completionData: any
  try {
    completionData = await completionRes.json()
  } catch (e) {
    console.error("OpenRouter JSON parse error:", e)
    return { error: "OpenRouter returned invalid JSON" }
  }

  // Accept several possible response shapes
  const content =
    completionData?.choices?.[0]?.message?.content ||
    completionData?.choices?.[0]?.text ||
    completionData?.output?.[0]?.content ||
    completionData?.result ||
    null

  if (!content) {
    console.error("OpenRouter response (no content):", JSON.stringify(completionData).slice(0, 2000))
    return { error: "Unable to generate the blog content." }
  }

  // Fetch random image from Unsplash
  let finalImageUrl: string | null = null

  try {
    const unsplashRes = await fetch(
      `${UNSPLASH_URL}?query=${encodeURIComponent(prompt)}&client_id=${NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}&orientation=landscape`,
    )

    if (!unsplashRes.ok) {
      throw new Error("Failed to fetch image from Unsplash")
    }

    const unsplashData = await unsplashRes.json()
    finalImageUrl = unsplashData?.urls?.regular || null
  } catch (err) {
    console.error("Unsplash API error:", err)
  }

  // Fallback if no image uploaded
  if (!finalImageUrl) {
    finalImageUrl = "/blog-post-concept.png"
  }

 // Instead of inserting into DB, return blog directly
  const blog = {
    id: Date.now().toString(),
    title: prompt,
    content,
    image_url: finalImageUrl,
    created_at: new Date().toISOString(),
  }

  // Revalidate homepage (so list updates if you keep them client-side)
  revalidatePath("/")

  // Redirect to dynamic route with query
  redirect(`/blog/${blog.id}?title=${encodeURIComponent(blog.title)}&image=${encodeURIComponent(blog.image_url!)}&content=${encodeURIComponent(blog.content)}`)
}

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getReadingTime(content: string) {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const readingTime = Math.ceil(words / wordsPerMinute)
  return readingTime
}

export function extractFirstParagraph(content: string) {
  // Remove markdown headers and get first paragraph
  const cleanContent = content.replace(/^#+\s+.*$/gm, "").trim()
  const firstParagraph = cleanContent.split("\n\n")[0]
  return firstParagraph.substring(0, 150) + (firstParagraph.length > 150 ? "..." : "")
}

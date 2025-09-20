import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/header'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from '@/components/ui/sonner'
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider" 
import { Suspense } from "react"

import './globals.css' 

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Ship Quick with Next-Blogger-AI",
  description: "Generate professional blog posts with AI in seconds",
  generator: "v0.app",
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang='en' className="dark">
        <body className={inter.className}>
          <Suspense fallback={null}>
            <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
              <Header />
              <main>{children}</main>
              <Toaster position='top-center' theme='dark' richColors />
              <Analytics />
            </ThemeProvider>
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  )
}

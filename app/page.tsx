
import Form from "@/components/form"
import RecentBlogs from "@/components/recent-blogs"
import { Suspense } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {Skeleton} from "@/components/ui/skeleton"

function RecentBlogsSkeleton() {
  return ( 
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-4 w-64 mx-auto" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => ( 
          <Card key={i} className="overflow-hidden">
            <Skeleton className="aspect-video w-full" />
            <CardContent className="p-4 space-y-3">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">

      <main className="container mx-auto px-4 py-12 space-y-16">
        {/* Hero Section */}
        <section className="py-12">
          <Form />
        </section>

        {/* Recent Blogs Section */}
        <section>
          <Suspense fallback={<RecentBlogsSkeleton />}>
            <RecentBlogs />
          </Suspense>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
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











// import Link from 'next/link'
// import Image from 'next/image'

// import { formatDate } from '@/lib/utils'
// import { getAllBlogs } from '@/lib/supabase'

// import Form from '@/components/form'
// import { Card, CardContent } from '@/components/ui/card'

// export const maxDuration = 60

// export default async function Home() {
//   const blogs = await getAllBlogs()

//   return (
//     <section className='py-28'>
//       <div className='container max-w-3xl'>
//         <Form />

//         <div className='mt-44'>
//           <h2 className='text-xl font-semibold leading-none tracking-tight'>
//             Recent blogs
//           </h2>

//           <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
//             {blogs?.map(blog => (
//               <Card key={blog.id} className='overflow-hidden'>
//                 <CardContent className='p-0'>
//                   <Link href={`/blog/${blog.id}`} key={blog.id}>
//                     <Image
//                       alt=''
//                       src={blog.imageUrl}
//                       width={200}
//                       height={200}
//                       className='w-full'
//                     />

//                     <div className='px-4 pb-3 pt-2'>
//                       <h3 className='font-medium'>{blog.title}</h3>
//                       <p className='text-xs text-gray-600'>
//                         {formatDate(blog.created_at)}
//                       </p>
//                     </div>
//                   </Link>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

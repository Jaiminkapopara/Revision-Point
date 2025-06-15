"use client"

import { useQuery } from '@tanstack/react-query'
import React, { useEffect } from 'react'
import { BLOG_QUERY_KEYS } from './utils/constants'
import CatLoader from '@/components/loaders/CatLoader'
import { toastError } from '@/utils/toast.utils'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'


const Blog = () => {

  const { blogSlug } = useParams()

  const { data: blog, isLoading: blogLoading, error: blogError } = useQuery({
    queryKey: BLOG_QUERY_KEYS.BLOG(blogSlug),
    queryFn: async () => {
      const res = await fetch(`/api/blogs/${blogSlug}`);
      if (!res.ok) throw new Error("Failed to fetch blog");
      return res.json();
    },
    select: (data) => data?.data || {}
  })

  console.log("blog", blog)

  useEffect(() => {
    if (blogError) {
      toastError("Error while fetching blog", blogError)
    }
  }, [blogError])

  return (
    <div className=" min-h-screen w-full">
      <div className="container mx-auto w-full">
        {blogLoading ? (
          <div className="flex justify-center items-center col-span-3"><CatLoader /></div>
        ) : <div className="min-h-screen bg-background">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative h-[74vh] w-full">
              <Link href="/blogs" className="absolute top-8 left-8 z-20 bg-background/50 p-3 rounded-full backdrop-blur-sm hover:bg-background/80 transition-colors">
                <ArrowLeft className="h-6 w-6 text-foreground" />
              </Link>
              <motion.div layoutId={`card-image-${blog.slug}`} className="absolute inset-0">
                <img src={blog.cover_image} alt={blog.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </motion.div>
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-foreground">
                <motion.p layoutId={`card-category-${blog.slug}`} className="font-semibold text-lg mb-2">{blog.category?.name}</motion.p>
                <motion.h1 layoutId={`card-title-${blog.slug}`} className="text-4xl md:text-6xl font-bold text-blue-primary leading-tight">
                  {blog.title}
                </motion.h1>
              </div>
            </div>

            <div className="max-w-4xl mx-auto p-8 md:p-12">
              <div
                className="prose dark:prose-invert prose-img:rounded-xl prose-img:shadow-md prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.html_content }}
              />
            </div>
          </motion.div>
        </div>}
      </div>
    </div>
  )
}

export default Blog

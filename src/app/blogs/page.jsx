"use client"

import { zenblog } from '@/lib/zenblog'
import { useQuery } from '@tanstack/react-query'
import React, { useEffect, useState } from 'react'
import { BLOGS_QUERY_KEYS } from './utils/constants'
import BlogCard from './components/BlogCard'
import CatLoader from '@/components/loaders/CatLoader'
import { toastError } from '@/utils/toast.utils'
import { DataTablePagination } from '@/components/ui/custom-pagination'

const Blogs = () => {

  const [pagination, setPagination] = useState({
    limit: 20,
    page: 1,
  })

  const { data: blogs, isLoading: blogsLoading, error: blogsError } = useQuery({
    queryKey: BLOGS_QUERY_KEYS.BLOGS(pagination.limit, pagination.page),
    queryFn: async () => {
      const res = await fetch(`/api/blogs?limit=${pagination.limit}&page=${pagination.page}`);
      if (!res.ok) throw new Error("Failed to fetch blogs");
      return res.json();
    },
  })

  useEffect(() => {
    if (blogsError) {
      toastError("Error while fetching blogs", blogsError)
    }
  }, [blogsError])

  return (
    <div className=" min-h-screen w-full">
      <div className="container mx-auto px-4 py-8 w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {blogsLoading ? (
          <div className="flex justify-center items-center col-span-3"><CatLoader /></div>
        ) : blogs?.data?.map((blog) => (
          <BlogCard key={blog.id} post={blog} />
        ))}
      </div>
      <div className="container mx-auto px-4 py-8 w-full max-w-7xl">
        <DataTablePagination
          page={pagination.page}
          limit={pagination.limit}
          rowCount={blogs?.total}
          setPage={(p) => setPagination(prev => ({ ...prev, page: p }))}
          setLimit={(l) => setPagination(prev => ({ ...prev, limit: l, page: 1 }))}
          customPerPageOptions={[10, 20, 50]} // Optional
        />
      </div>
    </div>
  )
}

export default Blogs

"use client"

import { QueryClient, QueryClientProvider as QueryProvider } from '@tanstack/react-query'
import React from 'react'

const QueryClientProvider = ({ children }) => {

    const queryClient = new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: false,
          }
        }
      });

  return (
      <QueryProvider client={queryClient}>{children}</QueryProvider>
  )
}

export default QueryClientProvider

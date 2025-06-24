"use client"

import { Button } from '@/components/ui/button'
import React from 'react'

const ErrorBoundary = ({ error, reset }) => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full h-full p-8">
      <h1 className="text-5xl font-bold mb-4">Something went wrong</h1>
      <p className="text-lg text-red-500">{error.message}</p>
      <Button className="mt-8" onClick={reset}>Restart</Button>
    </div>
  )
}

export default ErrorBoundary


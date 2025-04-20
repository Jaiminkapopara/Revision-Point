"use client"

import { Button } from '@/components/ui/button'
import React from 'react'

const ErrorBoundary = ({ error, reset }) => {
  return (
    <div>
      <h1>Error Boundary</h1>
      <p>{error.message}</p>
      <Button onClick={reset}>Reset</Button>
    </div>
  )
}

export default ErrorBoundary


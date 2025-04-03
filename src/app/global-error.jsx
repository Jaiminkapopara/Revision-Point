"use client"

import { Button } from '@/components/ui/button'
import React from 'react'

const GlobalError = () => {
    return (
        <html>
            <body>
                <h1>Global Error</h1>
                <Button onClick={() => window.location.reload()}>Refresh</Button>
            </body>
        </html>
    )
}

export default GlobalError

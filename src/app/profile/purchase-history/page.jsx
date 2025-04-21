"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'

const page = () => {

    return (
        <TabsContent value="purchase-history" className="w-full">
            purchase-history
        </TabsContent>
    )
}

export default page

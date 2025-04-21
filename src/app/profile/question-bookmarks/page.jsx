"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'

const page = () => {

    return (
        <TabsContent value="question-bookmarks" className="w-full">
            question-bookmarks
        </TabsContent>
    )
}

export default page

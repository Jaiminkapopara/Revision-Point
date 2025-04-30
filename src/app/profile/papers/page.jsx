"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import { getUserPaperGroupAccess } from '@/services/paperGroupAccess.services'
import { useUser } from '@/contexts/UserProvider'
import { QUERY_KEYS } from './components/constants'
import CatLoader from '@/components/loaders/CatLoader'
import PaperCard from '@/components/PaperCard'

const page = () => {

    const { user } = useUser()

    const { data: papers, isLoading: papersLoading, error: papersError } = useQuery({
        queryKey: QUERY_KEYS.PAPER_GROUP_ACCESS,
        queryFn: getUserPaperGroupAccess,
        enabled: !!user?.user_id,
        select: data => data?.data?.result
    })

    useEffect(() => {
        if (papersError) {
            toastError("Error while fetching paper groups", papersError)
        }
    }, [papersError])

    return (
        <TabsContent value="papers" className="w-full">
            {(papersLoading) ?
                <div className="flex justify-center items-center flex-1"><CatLoader /></div> :
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  gap-4 w-full p-6 bg-muted/30 rounded-4xl">
                    {papers?.map(paper => <PaperCard
                        key={paper.paper_group_id}
                        categoryId={paper.paper_category_id}
                        groupId={paper.paper_group_id}
                        title={paper.paper_group_title}
                        description={paper.paper_group_description}
                        rating={4.0}
                        ratingCount="1.2k Ratings"
                        benefits={["Best for people who want", "Best for people who want", "Best for people who want"]}
                        originalPrice="500"
                        currentPrice={paper.price}
                        soldCount="15k"
                        isBestSeller={true}
                        allData={paper}
                        isPurchased
                    />)}
                </div>}
        </TabsContent>
    )
}

export default page

"use client"

import { TabsContent } from '@/components/ui/tabs'
import { useEffect } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from './utils/constants'
import CatLoader from '@/components/loaders/CatLoader'
import { useRouter } from 'next/navigation'
import { getUserPaperAttempts } from '@/services/userPaperAttempts.services'
import PaperAttemptCard from './components/PaperAttemptCard'

const page = () => {

    const queryclient = useQueryClient()
    const router = useRouter();

    const { data: paperAttempts, isLoading: paperAttemptsLoading, error: paperAttemptsError } = useQuery({
        queryKey: QUERY_KEYS.PAPER_ATTEMPTS,
        queryFn: getUserPaperAttempts,
        select: data => data?.data?.result
    })

    useEffect(() => {
        if (paperAttemptsError) {
            toastError("Error while fetching paper attempts", paperAttemptsError)
        }
    }, [paperAttemptsError])

    const handlePaperAttemptClick = (attempt) => {
        if (attempt.paper_type === "assessment") {
            router.push(`/assessment-papers/${attempt.paper_category_id}/${attempt.paper_group_id}/${attempt.paper_id}/${attempt.attempt_id}`)
        } else if (attempt.paper_type === "mock") {
            router.push(`/mock-papers/${attempt.paper_category_id}/${attempt.paper_group_id}/${attempt.paper_id}/${attempt.attempt_id}`)
        }
    }

    return (
        <TabsContent value="paper-attempts" className="w-full">
            <div className="flex flex-col gap-2 w-full items-center justify-start">
                {(paperAttemptsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> : <div className='w-full max-w-[96dvw] md:max-w-[98dvw] xl:max-w-7xl mx-auto md:p-10 p-5 overflow-x-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {paperAttempts?.map((attempt) => (
                        <PaperAttemptCard key={attempt.attempt_id} attempt={attempt} onClick={(attempt) => handlePaperAttemptClick(attempt)} />
                    ))}
                </div>}
            </div>
        </TabsContent>
    )
}

export default page

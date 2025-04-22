"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from './utils/constants'
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from "@/app/admin/topics/utils/constants"
import { getUserBookmarkQuestions } from '@/services/bookmarkQuestions.services'
import QuestionCard from '@/components/QuestionCard'
import CatLoader from '@/components/loaders/CatLoader'
import { getAllQuestionTopics } from '@/services/questionTopics.services'

const page = () => {

    const { data: bookmarkQuestions, isLoading: bookmarkQuestionsLoading, error: bookmarkQuestionsError } = useQuery({
        queryKey: QUERY_KEYS.QUESTION_BOOKMARKS,
        queryFn: getUserBookmarkQuestions,
        select: data => data?.data?.result
    })

    const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
        queryKey: TOPIC_QUERY_KEYS.TOPICS,
        queryFn: getAllQuestionTopics,
        select: data => data?.data?.result
    })

    useEffect(() => {
        if (bookmarkQuestionsError) {
            toastError("Error while fetching bookmark questions", bookmarkQuestionsError)
        }
        if (topicsError) {
            toastError("Error while fetching topics", topicsError)
        }
    }, [bookmarkQuestionsError, topicsError])

    const topicOptions = useMemo(() => {
        if (topics) {
            return topics.map((option) => {
                return ({ label: option.topic_name, value: option.topic_id })
            })
        } else {
            return []
        }
    }, [topics])

    return (
        <TabsContent value="question-bookmarks" className="w-full">
            {(bookmarkQuestionsLoading || topicsLoading) ? <div className="flex justify-center items-center flex-1"><CatLoader /></div> :
                <div className="space-y-2 flex flex-col justify-center items-center">
                    {bookmarkQuestions?.map(question => <QuestionCard key={question.questionId} data={question} topicOptions={topicOptions} isFreePaper />)}
                </div>}
        </TabsContent>
    )
}

export default page

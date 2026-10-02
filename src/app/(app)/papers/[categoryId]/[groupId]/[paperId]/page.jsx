"use client"

import { useQuery } from "@tanstack/react-query"
import { useParams } from "next/navigation"
import { getActiveQuestionsByPaperId, getAllQuestionsWithDetailsByPaperId } from "@/services/questions.services"
import { QUERY_KEYS as QUESTIONS_QUERY_KEYS } from "@/app/admin/academic-papers/[paperId]/utils/constants"
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from "@/app/admin/topics/utils/constants"
import { QUERY_KEYS as PAPER_QUERY_KEYS } from "@/app/admin/academic-papers/utils/constants"
import { useEffect, useMemo } from "react"
import { toastError } from "@/utils/toast.utils"
import CatLoader from "@/components/loaders/CatLoader"
import QuestionCard from "@/components/QuestionCard"
import { getAllQuestionTopics } from "@/services/questionTopics.services"
import { getAcademicPaperById } from "@/services/academicPapers.services"
import PaperDetailsCard from "@/components/PaperDetailsCard"
import { Loader, Presentation } from "lucide-react"
import Whiteboard from "@/components/whiteboard/Whiteboard"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { useUser } from "@/contexts/UserProvider"
import { QUERY_KEYS } from "../utils/constants"
import { getUserPaperGroupAccessByPaperGroupId } from "@/services/paperGroupAccess.services"

export default function Page() {

  const { user } = useUser()
  const { paperId, groupId } = useParams()

  const { data: userAccess, isLoading: userAccessLoading, error: userAccessError } = useQuery({
    queryKey: QUERY_KEYS.PAPER_GROUP_ACCESS,
    queryFn: () => getUserPaperGroupAccessByPaperGroupId({ paperGroupId: groupId }),
    select: data => data.data.result,
    enabled: !!(groupId && user?.user_id)
  })

  const { data: questions, isLoading: questionsLoading, error: questionsError } = useQuery({
    queryKey: QUESTIONS_QUERY_KEYS.ACTIVE_QUESTIONS(paperId),
    queryFn: () => getActiveQuestionsByPaperId({ paperId: paperId }),
    select: data => data?.data?.result,
    enabled: !!paperId,
  })

  const { data: paper, isLoading: paperLoading, error: paperError } = useQuery({
    queryKey: PAPER_QUERY_KEYS.PAPER_BY_ID(paperId),
    queryFn: () => getAcademicPaperById({ paperId: paperId }),
    select: data => data?.data?.result,
    enabled: !!paperId,
  })

  const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
    queryKey: TOPIC_QUERY_KEYS.TOPICS,
    queryFn: getAllQuestionTopics,
    select: data => data?.data?.result
  })

  useEffect(() => {
    if (userAccessError) {
      toastError("Error while fetching user access", userAccessError)
    }
    if (questionsError) {
      toastError("Error while fetching questions", questionsError)
    }
    if (paperError) {
      toastError("Error while fetching paper detail", paperError)
    }
    if (topicsError) {
      toastError("Error while fetching topics", topicsError)
    }
  }, [userAccessError, questionsError, paperError, topicsError])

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
    <div className="max-w-7xl mx-auto flex gap-4 flex-col-reverse lg:flex-row justify-center items-center lg:items-start w-full p-4">
      {(questionsLoading || topicsLoading || userAccessLoading) ? <div className="flex justify-center items-center flex-1"><CatLoader /></div> :
        <div className="space-y-2 flex flex-col justify-center items-center w-full">
          {questions?.map(question => <QuestionCard key={question.questionId} data={question} topicOptions={topicOptions} hasSubscription={user?.user_type === "admin" || !userAccess} showShare />)}
        </div>}
      <div className='lg:sticky lg:top-6 w-full flex justify-center '>
        {paperLoading ? <div className="min-h-60 flex justify-content items-center"><Loader className="animate-spin" /></div> : <PaperDetailsCard data={paper} />}
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            // size="icon"
            className="fixed bottom-6 right-6 z-50 shadow-lg rounded-full size-16"
          >
            <Presentation className="size-8" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full max-w-7xl">
          <Whiteboard />
        </PopoverContent>
      </Popover>
    </div>
  );
}

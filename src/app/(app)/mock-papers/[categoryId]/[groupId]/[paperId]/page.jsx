"use client"

import { useQuery } from "@tanstack/react-query"
import { useParams } from "next/navigation"
import { getActiveQuestionsByPaperId, getAllQuestionsWithDetailsByPaperId } from "@/services/questions.services"
import { QUERY_KEYS as QUESTIONS_QUERY_KEYS } from "@/app/admin/academic-papers/[paperId]/utils/constants"
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from "@/app/admin/topics/utils/constants"
import { QUERY_KEYS as PAPER_QUERY_KEYS } from "@/app/admin/academic-papers/utils/constants"
import { useEffect, useMemo, useState } from "react"
import { toastError } from "@/utils/toast.utils"
import CatLoader from "@/components/loaders/CatLoader"
import QuestionCard from "@/components/QuestionCard"
import { getAllQuestionTopics } from "@/services/questionTopics.services"
import { getAcademicPaperById, getUserAcademicPaperAccessByPaperId } from "@/services/academicPapers.services"
import PaperDetailsCard from "@/components/PaperDetailsCard"
import { Loader, Presentation } from "lucide-react"
import Whiteboard from "@/components/whiteboard/Whiteboard"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { useUser } from "@/contexts/UserProvider"
import QuizeStartPage from "./components/QuizeStartPage"

export default function Page() {

  const { user } = useUser()
  const { paperId, groupId } = useParams()

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(-1)

  const { data: userAccess, isLoading: userAccessLoading, error: userAccessError } = useQuery({
    queryKey: PAPER_QUERY_KEYS.ACADEMIC_PAPER_ACCESS(paperId),
    queryFn: () => getUserAcademicPaperAccessByPaperId({ paperId: paperId }),
    select: data => data.data.result,
    enabled: !!(paperId && user?.user_id)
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

  // TODO: on final question submition show result modal & also need to group one time submited questions
  const onAnswerSubmit = (formData, data) => {
    if (currentQuestionIndex < questions?.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  return (
    <div className="max-w-7xl mx-auto flex gap-4 flex-col-reverse lg:flex-row justify-center items-center lg:items-start w-full p-4">
      {currentQuestionIndex >= 0 ? <>
        {(questionsLoading || topicsLoading || userAccessLoading) ? <div className="flex justify-center items-center flex-1"><CatLoader /></div> :
          <div className="space-y-2 flex flex-col justify-center items-center">
            <div className="flex flex-col gap-2 text-4xl font-bold text-blue-primary">{currentQuestionIndex + 1}/{questions?.length}</div>
            {questions?.length > 0 ? <QuestionCard key={questions[currentQuestionIndex].questionId} data={questions[currentQuestionIndex]} topicOptions={topicOptions} hasSubscription={userAccess?.paper_id !== paperId} onAnswerSubmit={onAnswerSubmit} /> : <div className="flex justify-center items-center flex-1">No questions found</div>}
          </div>}
        <div className='lg:sticky lg:top-6 flex-1 w-full flex justify-center '>
          {paperLoading ? <div className="min-h-60 flex justify-content items-center"><Loader className="animate-spin" /></div> : <PaperDetailsCard data={paper} />}
        </div>
      </> : <div className="flex justify-center items-center flex-1">
        <QuizeStartPage quizData={{...paper, total_questions: questions?.length}} />
      </div>}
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

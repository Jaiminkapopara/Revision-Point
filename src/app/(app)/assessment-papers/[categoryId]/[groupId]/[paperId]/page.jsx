"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { useParams, usePathname, useRouter } from "next/navigation"
import { getActiveQuestionsByPaperId, getAllQuestionsWithDetailsByPaperId } from "@/services/questions.services"
import { QUERY_KEYS as QUESTIONS_QUERY_KEYS } from "@/app/admin/academic-papers/[paperId]/utils/constants"
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from "@/app/admin/topics/utils/constants"
import { QUERY_KEYS as PAPER_QUERY_KEYS } from "@/app/admin/academic-papers/utils/constants"
import { useEffect, useMemo, useRef, useState } from "react"
import { toastError, toastSuccess } from "@/utils/toast.utils"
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
import { checkUserAlreadyAttemptedPaper, createPaperAttempt } from "@/services/userPaperAttempts.services"
import { createUserQuestionAnswer } from "@/services/userQuestionAnswers.services"
import CountdownTimer from "@/components/CountdownTimer"
import { QUERY_KEYS } from "./utils/constants"

export default function Page() {

  const { user } = useUser()
  const { paperId, groupId } = useParams()
  const router = useRouter();
  const pathname = usePathname()
  const startTimeRef = useRef(null);
  const countDownTimerRef = useRef();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(-1)
  const [attemptId, setAttemptId] = useState(null)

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

  const { data: alreadyAttempted, isLoading: alreadyAttemptedLoading, error: alreadyAttemptedError } = useQuery({
    queryKey: QUERY_KEYS.CHECK_USER_ALREADY_ATTEMPTED(paperId),
    queryFn: () => checkUserAlreadyAttemptedPaper({ paperId: paperId }),
    select: data => data?.data?.result,
    enabled: !!paperId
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
    if (alreadyAttemptedError) {
      toastError("Error while checking if user already attempted", alreadyAttemptedError)
    }
  }, [userAccessError, questionsError, paperError, topicsError, alreadyAttemptedError])

  useEffect(() => {
    if (currentQuestionIndex >= 0) {
      startTimeRef.current = Date.now();
    }
  }, [currentQuestionIndex]);

  const topicOptions = useMemo(() => {
    if (topics) {
      return topics.map((option) => {
        return ({ label: option.topic_name, value: option.topic_id })
      })
    } else {
      return []
    }
  }, [topics])

  const createPaperAttemptMutation = useMutation({
    mutationFn: createPaperAttempt,
    onSuccess: (data, variables) => {
      setAttemptId(data.data.result.attempt_id)
      if (questions?.length > 0) {
        setCurrentQuestionIndex(0)
      }
    },
    onError: (error) => {
      toastError("Error attempting paper", error)
    }
  })

  const createUserQuestionAnswerMutation = useMutation({
    mutationFn: createUserQuestionAnswer,
    onSuccess: () => {
      toastSuccess("Question answer submitted successfully")
      if (currentQuestionIndex < questions?.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        router.push(`${pathname}/${attemptId}`)
      }
    },
    onError: (error) => {
      toastError("Error creating user question answer", error)
    },
    onSettled: () => {
      startTimeRef.current = Date.now();
    }
  })

  const onAnswerSubmit = (formData, data) => {
    // attempt_id, question_id, option_id, fill_in_blank_answer, is_correct, time_taken
    const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000); // in seconds

    createUserQuestionAnswerMutation.mutate({ body: { attempt_id: attemptId, question_id: data.questionId, option_id: formData.option_id || null, fill_in_blank_answer: formData.fill_in_blank_answer, is_correct: formData.is_correct, time_taken: timeSpent } })
  }

  const handleQuizStart = (data) => {
    if (userAccess?.paper_id !== paperId && Number(paper?.academic_paper_price) > 0) {
      toastError("You are not authorized to attempt this paper")
      return
    }
    if (alreadyAttempted) {
      toastError("You have already attempted this paper")
      return
    }
    if (!alreadyAttempted && (userAccess?.paper_id === paperId || Number(paper?.academic_paper_price) === 0)) {
      createPaperAttemptMutation.mutate({ paperId: paperId })
    }
  }

  return (
    <div className="max-w-7xl mx-auto flex flex-col items-center w-full p-4 sm:p-6">
      {currentQuestionIndex >= 0 ? (
        <>
          {/* Top Paper Header Strip */}
          {paperLoading ? (
            <div className="w-full mb-6 min-h-24 flex justify-center items-center">
              <Loader className="animate-spin text-blue-500" />
            </div>
          ) : (
            paper && (
              <div className="w-full mb-6">
                <PaperDetailsCard data={paper} />
              </div>
            )
          )}

          {(questionsLoading || topicsLoading || userAccessLoading || alreadyAttemptedLoading) ? (
            <div className="flex justify-center items-center flex-1 py-12"><CatLoader /></div>
          ) : (
            <div className="space-y-4 flex flex-col justify-center items-center w-full">
              <div className="flex flex-row items-center justify-between gap-2 w-full text-4xl font-bold text-blue-primary">
                <span>{currentQuestionIndex + 1}/{questions?.length}</span>
                <div className="w-40">
                  <CountdownTimer
                    ref={countDownTimerRef}
                    duration={paper?.duration}
                    onComplete={() => router.push(`${pathname}/${attemptId}`)}
                    autoStart={true}
                    warningThreshold={5}
                  />
                </div>
              </div>
              {questions?.length > 0 ? (
                <QuestionCard
                  key={questions[currentQuestionIndex].questionId}
                  data={questions[currentQuestionIndex]}
                  topicOptions={topicOptions}
                  hasSubscription={user?.user_type === "admin" || userAccess?.paper_id === paperId}
                  isQuizMode={true}
                  onAnswerSubmit={onAnswerSubmit}
                  isSubmitting={createUserQuestionAnswerMutation.isPending}
                />
              ) : (
                <div className="flex justify-center items-center flex-1">No questions found</div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="flex justify-center items-center flex-1">
          <QuizeStartPage quizData={{ ...paper, total_questions: questions?.length }} onQuizStart={handleQuizStart} paperIsLoading={questionsLoading || paperLoading} />
        </div>
      )}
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

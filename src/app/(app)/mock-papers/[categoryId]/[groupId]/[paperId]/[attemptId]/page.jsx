"use client"

import { useQuery } from "@tanstack/react-query"
import { useParams, useRouter } from "next/navigation"
import { useUser } from "@/contexts/UserProvider"
import { getPaperAttemptAnalyticsByAttemptId } from "@/services/userPaperAttempts.services"
import { QUERY_KEYS as QUESTIONS_QUERY_KEYS } from "@/app/admin/academic-papers/[paperId]/utils/constants"
import { QUERY_KEYS } from "./utils/constants"
import { QUERY_KEYS as PAPER_QUERY_KEYS } from "@/app/admin/academic-papers/utils/constants"
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from "@/app/admin/topics/utils/constants"
import { useEffect, useMemo } from "react"
import { getActiveQuestionsByPaperId } from "@/services/questions.services"
import { toastError } from "@/utils/toast.utils"
import { getAcademicPaperById } from "@/services/academicPapers.services"
import PaperDetailsCard from "@/components/PaperDetailsCard"
import CatLoader from "@/components/loaders/CatLoader"
import { CircleCheckBig, CircleX, Loader, Timer, TrendingUp } from "lucide-react"
import QuestionCard from "@/components/QuestionCard"
import { getAllQuestionTopics } from "@/services/questionTopics.services"
import { Chip } from "@/components/ui/chip"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tooltip } from "@/components/ui/tremor/tremor-tooltip"
import { cn } from "@/lib/utils"
import { Label, Pie, PieChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { getAgeGroupPaperCategoryById } from "@/services/paperCategories.services"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import PaperCard from "@/components/PaperCard"
import PaperGroupCard from "@/components/PaperGroupCard"
import ShareButton from "@/components/share/ShareButton"
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants"

export default function Page() {

  const { user } = useUser()
  const { paperId, attemptId, categoryId } = useParams()
  const router = useRouter()

  const { data: analytics, isLoading: analyticsLoading, error: analyticsError } = useQuery({
    queryKey: QUERY_KEYS.PAPER_ATTEMPT_ANALYTICS(attemptId),
    queryFn: () => getPaperAttemptAnalyticsByAttemptId({ attemptId: attemptId }),
    select: data => data.data.result,
    enabled: !!(attemptId && user?.user_id)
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

  const { data: paperCategories, isLoading: paperCategoriesLoading, error: paperCategoriesError } = useQuery({
    queryKey: PAPER_QUERY_KEYS.PAPER_CATEGORIES_BY_CATEGORY_ID(categoryId),
    queryFn: () => getAgeGroupPaperCategoryById({ paperCategoryId: categoryId }),
    select: data => data?.data?.result,
    enabled: !!categoryId
  })

  useEffect(() => {
    if (analyticsError) {
      toastError("Error fetching analytics", analyticsError)
    }
    if (questionsError) {
      toastError("Error fetching questions", questionsError)
    }
    if (paperError) {
      toastError("Error fetching paper", paperError)
    }
    if (topicsError) {
      toastError("Error fetching topics", topicsError)
    }
    if (paperCategoriesError) {
      toastError("Error fetching paper categories", paperCategoriesError)
    }
  }, [analyticsError, questionsError, paperError, topicsError, paperCategoriesError])

  const structuredQuestions = useMemo(() => {
    if (!questions || !analytics) return []
    return questions.map((question) => {
      const analyticsData = analytics?.questionAnswerResult?.find((data) => data.question_id === question.questionId)
      return {
        ...question,
        ...analyticsData,
      }
    })
  }, [questions, analytics])

  const topicOptions = useMemo(() => {
    if (topics) {
      return topics.map((option) => {
        return ({ label: option.topic_name, value: option.topic_id })
      })
    } else {
      return []
    }
  }, [topics])

  const handleClick = (paperGroup) => {
    if (paperGroup.paper_type === "assessment") {
      return router.push(`/assessment-papers/${paperGroup.paper_category_id}`)
    }
    if (paperGroup.paper_type === "mock") {
      return router.push(`/mock-papers/${paperGroup.paper_category_id}`)
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-4">
      <div className="max-w-7xl mx-auto flex gap-4 flex-col-reverse lg:flex-row justify-center items-center lg:items-start w-full p-4">
        {(questionsLoading || analyticsLoading || topicsLoading) ? <div className="flex justify-center items-center flex-1"><CatLoader /></div> :
          <div className="space-y-4 flex flex-col justify-center items-center w-full">
            {structuredQuestions?.map((question, index) => <div key={question.questionId} className="w-full max-w-3xl lg:w-3xl rounded-xl bg-blue-tertiary flex flex-col">
              <div className="w-full flex justify-between items-center px-4 py-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">{index + 1}.</h2>
                  {question?.correct_questions === "1" && <div className="text-green-400 flex items-center gap-1 text-lg font-bold"><CircleCheckBig className="size-5" /> Correct</div>}
                  {question?.correct_questions === "0" && <div className="text-red-500 flex items-center gap-1 text-lg font-bold"><CircleX className="size-5" /> Incorrect</div>}</div>
                <div className="text-2xl font-bold"><Chip className="gap-1" variant="light" color="yellow" radius="md" size="sm" border="none" ><Timer size={16} />{question?.time_taken} Sec.</Chip></div>
              </div>
              <QuestionCard key={question.questionId} data={question} topicOptions={topicOptions} isReviewMode />
            </div>)}
          </div>}
        <div className='w-full flex justify-center'>
          {(paperLoading || analyticsLoading) ? <div className="min-h-60 flex justify-content items-center"><Loader className="animate-spin" /></div> : <div className="w-full max-w-3xl grid grid-cols-2 lg:grid-cols-1 gap-4 ">
            <div className="col-span-2 flex justify-center">
              <ShareButton
                display="button"
                resourceType={SHARE_RESOURCE_TYPES.ATTEMPT}
                resourceId={attemptId}
                title={paper?.paper_title}
                subtitle="Your score and topic breakdown"
                label="Share my result"
                variant="primary-outline"
              />
            </div>
            <PaperDetailsCard data={paper} className="col-span-2" />
            <div className="col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-4">
              <OverAllAnalytics analytics={analytics?.overAllAnalyticsResult?.[0]} />
              <DifficultyWiseAnalytics analytics={analytics?.difficultyWiseGroupedAnalyticsResult} />
            </div>
            <TopicWiseAnalytics analytics={analytics?.topicWiseAnalyticsResult} className="col-span-2" />
            <div className="col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-4">
              <ChartPieDonutText analytics={analytics?.scoredMarksAnalyticsResult?.[0]} />
            </div>
          </div>}
        </div>
      </div>
      <div className="w-full flex justify-center px-6 py-2">
        {paperCategoriesLoading ? <CatLoader /> : <PaperCategoryCarousel paperCategories={paperCategories} onClick={handleClick} />}
      </div>
    </div>
  );
}

const OverAllAnalytics = ({ analytics }) => {
  return (
    <Card className="w-full max-w-3xl rounded-2xl shadow-md border p-4 bg-muted/30">
      <CardHeader>
        <h2 className="text-xl font-bold leading-tight text-blue-primary">Overall Analytics</h2>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
        <div className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-orange-500">
          Total Questions
          <Chip className='gap-1 p-1 py-0' variant='light' color='orange' radius='pill' border='none'>{analytics?.total_questions}</Chip>
        </div>
        <div className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-green-500">
          Correct Questions
          <Chip className='gap-1 p-1 py-0' variant='light' color='green' radius='pill' border='none'>{analytics?.correct_count}</Chip>
        </div>
        <div className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-red-500">
          Incorrect Questions
          <Chip className='gap-1 p-1 py-0' variant='light' color='red' radius='pill' border='none'>{Number(analytics?.total_questions) - Number(analytics?.correct_count)}</Chip>
        </div>
        <div className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-yellow-500">
          Total Time Taken
          <Chip className='gap-1 p-1 py-0' variant='light' color='yellow' radius='pill' border='none'>{analytics?.total_time_sec} Sec.</Chip>
        </div>
        <div className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-pink-500">
          Average Time Taken
          <Chip className='gap-1 p-1 py-0' variant='light' color='pink' radius='pill' border='none'>{analytics?.avg_time_sec} Sec.</Chip>
        </div>
      </CardContent>
    </Card>
  )
}

const DifficultyWiseAnalytics = ({ analytics }) => {
  return (
    <Card className="w-full max-w-3xl rounded-2xl shadow-md border p-4 bg-muted/30">
      <CardHeader>
        <h2 className="text-xl font-bold leading-tight text-blue-primary">Difficulty Wise Analytics</h2>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
        {analytics?.map((item, index) => <div key={index} className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-purple-500">
          <h2 className="text-sm capitalize">{item?.difficulty_level}</h2>
          <div className="flex items-center gap-1">
            <Tooltip content="Total questions"><Chip className='gap-1 p-1 py-0' variant='light' color='orange' radius='pill' border='none'>{item?.total}</Chip></Tooltip>
            <Tooltip content="Correct questions"><Chip className='gap-1 p-1 py-0' variant='light' color='green' radius='pill' border='none'>{item?.correct}</Chip></Tooltip>
            <Tooltip content="Incorrect questions"><Chip className='gap-1 p-1 py-0' variant='light' color='red' radius='pill' border='none'>{item?.incorrect}</Chip></Tooltip>
            <Tooltip content="Average time taken to answer a question"><Chip className='gap-1 p-1 py-0' variant='light' color='pink' radius='pill' border='none'>{item?.avg_time_sec} Sec.</Chip></Tooltip>
          </div>
        </div>)}
      </CardContent>
    </Card>
  )
}

const TopicWiseAnalytics = ({ analytics, className }) => {
  return (
    <Card className={cn("w-full max-w-3xl rounded-2xl shadow-md border p-4 bg-muted/30", className)}>
      <CardHeader>
        <h2 className="text-xl font-bold leading-tight text-blue-primary">Topic Wise Analytics</h2>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
        {analytics?.map((item, index) => <div key={index} className="flex items-center justify-between border-b border-dashed py-1 gap-2 text-lime-500">
          <h2 className="text-sm capitalize">{item?.topic_name}</h2>
          <div className="flex items-center gap-1">
            <Tooltip content="Total questions"><Chip className='gap-1 p-1 py-0' variant='light' color='orange' radius='pill' border='none'>{item?.questions_in_topic}</Chip></Tooltip>
            <Tooltip content="Correct questions"><Chip className='gap-1 p-1 py-0' variant='light' color='green' radius='pill' border='none'>{item?.correct_in_topic}</Chip></Tooltip>
            <Tooltip content="Incorrect questions"><Chip className='gap-1 p-1 py-0' variant='light' color='red' radius='pill' border='none'>{Number(item?.questions_in_topic) - Number(item?.correct_in_topic)}</Chip></Tooltip>
            <Tooltip content="Average time taken to answer a question"><Chip className='gap-1 p-1 py-0' variant='light' color='pink' radius='pill' border='none'>{item?.avg_time_sec} Sec.</Chip></Tooltip>
          </div>
        </div>)}
      </CardContent>
    </Card>
  )
}

const ChartPieDonutText = ({ analytics }) => {

  const chartConfig = {
    marks: {
      label: "Marks",
    },
    scored_marks: {
      label: "Scored Marks",
      color: "oklch(.723 .219 149.579)",
    },
    loss_marks: {
      label: "Loss Marks",
      color: "oklch(.637 .237 25.331)",
    },
  }

  const chartData = [
    { type: "scored_marks", marks: Number(analytics?.scored_marks) || 0, fill: "oklch(.723 .219 149.579)" },
    { type: "loss_marks", marks: Number(analytics?.total_marks) - Number(analytics?.scored_marks) || 0, fill: "oklch(.637 .237 25.331)" },
  ]

  return (
    <Card className="w-full max-w-3xl rounded-2xl shadow-md border p-4 bg-muted/30">
      <CardHeader>
        <h2 className="text-xl font-bold leading-tight text-blue-primary">Marks Distribution</h2>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
              defaultIndex={0}
            />
            <Pie
              data={chartData}
              dataKey="marks"
              nameKey="type"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {analytics?.percentage_score} %
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Marks
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const PaperCategoryCarousel = ({ paperCategories, onClick }) => {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-7xl mx-auto py-4 lg:py-8"
    >
      <CarouselContent className="py-4">
        {paperCategories?.map((item, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <PaperGroupCard paperCategory={item} onVisit={onClick} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-4 size-10" />
      <CarouselNext className="-right-4 size-10" />
    </Carousel>
  )
}

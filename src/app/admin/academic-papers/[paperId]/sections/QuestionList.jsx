import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { QUERY_KEYS } from '../utils/constants'
import CommonTable from '@/components/common/Table'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { toastError } from '@/utils/toast.utils'
import { Chip } from '@/components/ui/chip'
import { Button } from '@/components/ui/button'
import { Info, Pencil, SquareArrowOutUpRight } from 'lucide-react'
import RowDetailsModal from '@/components/common/RowDetailsModal'
import CatLoader from '@/components/loaders/CatLoader'
import { getAllAcademicPapers } from '@/services/academicPapers.services'
import { redirect, usePathname, useRouter } from 'next/navigation'
import { getAllQuestionsWithDetailsByPaperId } from '@/services/questions.services'
import QuestionCard from '@/components/QuestionCard'

const QuestionList = ({ currentPaperId, setSelectedQuestion, setIsQuestionEdit, setShowQuestionForm, topicOptions }) => {

  const router = useRouter();
  const pathname = usePathname();

  const [selectedRawData, setSelectedRawData] = useState()

  const { data: questions, isLoading: questionsLoading, error: questionsError } = useQuery({
    queryKey: QUERY_KEYS.QUESTIONS(currentPaperId),
    queryFn: () => getAllQuestionsWithDetailsByPaperId({ paperId: currentPaperId }),
    enabled: !!currentPaperId
  })

  useEffect(() => {
    if (questionsError) {
      toastError(`Error while fetching questions`, questionsError)
    }
  }, [questionsError])

  const handleInfoClick = (row) => {
    setSelectedRawData(row)
  }

  const handleEdit = (row) => {
    setSelectedQuestion(row)
    setIsQuestionEdit(true)
    setShowQuestionForm(true)
  }

  return (
    <div className="space-y-2 flex flex-col justify-center items-center w-full">
      {(questionsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> :
        <>
          {questions?.data?.result?.map(question => <QuestionCard key={question.questionId} data={question} topicOptions={topicOptions} isFreePaper showEdit onEditQuestion={() => handleEdit(question)} />)}
        </>}
    </div>
  )
}

export default QuestionList

"use client"

import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import QuestionForm from './components/QuestionForm'
import QuestionList from './sections/QuestionList'
import BulkUploadQuestionsDialog from './components/BulkUploadQuestionsDialog'
import { Button } from '@/components/ui/button'
import { Plus, Upload } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { toastError } from '@/utils/toast.utils'
import { useParams } from 'next/navigation'
import { getAllQuestionTopics } from '@/services/questionTopics.services'
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from '../../topics/utils/constants';
import { useQuery } from '@tanstack/react-query'
import { getPaperTypeByPaperId } from '@/services/academicPapers.services'
import { QUERY_KEYS as PAPER_QUERY_KEYS } from '../utils/constants'

const page = () => {

  const { paperId } = useParams()

  const [showQuestionForm, setShowQuestionForm] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [isQuestionEdit, setIsQuestionEdit] = useState(false)
  const [showBulkUpload, setShowBulkUpload] = useState(false)

  const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
    queryKey: TOPIC_QUERY_KEYS.TOPICS,
    queryFn: getAllQuestionTopics
  })

  const { data: paperType, isLoading: paperTypeLoading, error: paperTypeError } = useQuery({
    queryKey: PAPER_QUERY_KEYS.ACADEMIC_PAPER_ACCESS(paperId),
    queryFn: () => getPaperTypeByPaperId({ paperId: paperId }),
    select: data => data?.data?.result,
    enabled: !!paperId,
  })

  useEffect(() => {
    if (topicsError) {
      toastError('Error while fetching topics', topicsError)
    }
    if (paperTypeError) {
      toastError('Error while fetching paper type', paperTypeError)
    }
  }, [topicsError, paperTypeError])

  const topicOptions = useMemo(() => {
    if (topics?.data?.result) {
      return topics.data.result.map((option) => {
        return ({ label: option.topic_name, value: option.topic_id })
      })
    } else {
      return []
    }
  }, [topics])

  const handleOpenQuestionForm = () => {
    setShowQuestionForm(true)
    setIsQuestionEdit(false)
    setSelectedQuestion(null)
  }

  const handleCloseQuestionForm = () => {
    setShowQuestionForm(false)
    setIsQuestionEdit(false)
    setSelectedQuestion(null)
  }

  return (
    <TabsContent value="academic-papers" className="w-full">
      <QuestionForm
        currentPaperId={paperId}
        paperType={paperType}
        isEdit={isQuestionEdit}
        isOpen={showQuestionForm}
        onHide={handleCloseQuestionForm}
        selectedData={selectedQuestion}
      />
      <BulkUploadQuestionsDialog
        currentPaperId={paperId}
        isOpen={showBulkUpload}
        onHide={() => setShowBulkUpload(false)}
        topicOptions={topicOptions}
      />
      <div className='space-y-1'>
        <div className='flex justify-end gap-2'>
          <Button variant="add" onClick={() => setShowBulkUpload(true)}><Upload size={16} />Bulk Upload (CSV)</Button>
          <Button variant="add" onClick={handleOpenQuestionForm}><Plus size={16} />Add Question</Button>
        </div>
        <Separator />
        <div className=''>
          <QuestionList
            currentPaperId={paperId}
            setSelectedQuestion={setSelectedQuestion}
            setIsQuestionEdit={setIsQuestionEdit}
            setShowQuestionForm={setShowQuestionForm}
            topicOptions={topicOptions}
          />
        </div>
      </div>
    </TabsContent>
  )
}

export default page

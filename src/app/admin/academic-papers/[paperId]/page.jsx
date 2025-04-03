"use client"

import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import QuestionForm from './components/QuestionForm'
import QuestionList from './sections/QuestionList'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { toastError } from '@/utils/toast.utils'
import { useParams } from 'next/navigation'
import { getAllQuestionTopics } from '@/services/questionTopics.services'
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from '../../topics/utils/constants';
import { useQuery } from '@tanstack/react-query'

const page = () => {

    const { paperId } = useParams()

    const [showQuestionForm, setShowQuestionForm] = useState(false)
    const [selectedQuestion, setSelectedQuestion] = useState(null)
    const [isQuestionEdit, setIsQuestionEdit] = useState(false)

    const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
        queryKey: TOPIC_QUERY_KEYS.TOPICS,
        queryFn: getAllQuestionTopics
      })
    
      useEffect(() => {
        if (topicsError) {
          toastError('Error while fetching topics', topicsError)
        }
      }, [topicsError])
    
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
                isEdit={isQuestionEdit}
                isOpen={showQuestionForm}
                onHide={handleCloseQuestionForm}
                selectedData={selectedQuestion}
            />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenQuestionForm}><Plus size={16} />Add Question</Button>
                </div>
                <Separator />
                <div className=''>
                    {paperId}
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

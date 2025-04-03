"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import TopicTable from './components/TopicTable'
import TopicForm from './components/TopicForm'
import { Separator } from '@/components/ui/separator'
import { getAllQuestionTopics } from '@/services/questionTopics.services'
import { QUERY_KEYS } from './utils/constants'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'

const page = () => {

    const [showTopicForm, setShowTopicForm] = useState(false)
    const [selectedTopic, setSelectedTopic] = useState(null)
    const [isTopicEdit, setIsTopicEdit] = useState(false)

    const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
        queryKey: QUERY_KEYS.TOPICS,
        queryFn: getAllQuestionTopics
      })
    
      useEffect(() => {
        if (topicsError) {
          toastError(`Error while fetching topics`, topicsError)
        }
      }, [topicsError])

      const topicOptions = useMemo(() => {
        if (topics?.data?.result){
            return topics.data.result.map((option) => {
                return ({ label: option.topic_name, value: option.topic_id })
            })
        }else{
            return []
        }
      }, [topics])

    const handleOpenTopicForm = () => {
        setShowTopicForm(true)
        setIsTopicEdit(false)
        setSelectedTopic(null)
    }

    const handleCloseTopicForm = () => {
        setShowTopicForm(false)
        setIsTopicEdit(false)
        setSelectedTopic(null)
    }

    return (
        <TabsContent value="topics" className="w-full">
            <TopicForm isEdit={isTopicEdit} isOpen={showTopicForm} onHide={handleCloseTopicForm} selectedData={selectedTopic} topicOptions={topicOptions} isTopicOptionLoading={topicsLoading}/>
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenTopicForm}><Plus size={16} />Add Topic</Button>
                </div>
                <Separator />
                <div className=''>
                    <TopicTable setSelectedTopic={setSelectedTopic} setIsTopicEdit={setIsTopicEdit} setShowTopicForm={setShowTopicForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

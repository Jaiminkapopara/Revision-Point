"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import PaperGroupTable from './components/PaperGroupTable'
import { Separator } from '@/components/ui/separator'
import PaperGroupForm from './components/PaperGroupForm'
import { getActivePaperCategories } from '@/services/paperCategories.services'
import { useQuery } from '@tanstack/react-query'
import { toastError } from '@/utils/toast.utils'
import { QUERY_KEYS as PAPER_CATEGORIES_QUERY_KEYS } from '../paper-categories/utils/constants'
import { QUERY_KEYS as SUBJECT_QUERY_KEYS } from '../subjects/utils/constants'
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from '../topics/utils/constants'
import { getActiveQuestionTopics } from '@/services/questionTopics.services'
import { getActiveSubjects } from '@/services/subjects.services'

const page = () => {

    const [showPaperGroupForm, setShowPaperGroupForm] = useState(false)
    const [selectedPaperGroup, setSelectedPaperGroup] = useState(null)
    const [isPaperGroupEdit, setIsPaperGroupEdit] = useState(false)

    const { data: activePaperCategories, isLoading: activePaperCategoriesLoading, error: activePaperCategoriesError } = useQuery({
        queryKey: PAPER_CATEGORIES_QUERY_KEYS.ACTIVE_PAPER_CATEGORIES,
        queryFn: getActivePaperCategories,
        select: data => data.data.result
    })

    const { data: subjects, isLoading: subjectsLoading, error: subjectsError } = useQuery({
        queryKey: SUBJECT_QUERY_KEYS.ACTIVE_SUBJECTS,
        queryFn: getActiveSubjects,
        select: data => data.data.result
    })

    const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
        queryKey: TOPIC_QUERY_KEYS.ACTIVE_TOPICS,
        queryFn: getActiveQuestionTopics,
        select: data => data.data.result
    })

    useEffect(() => {
        if (activePaperCategoriesError) {
            toastError(`Error while fetching active paper categories`, activePaperCategoriesError)
        }
        if (subjectsError) {
            toastError(`Error while fetching subjects`, subjectsError)
        }
        if (topicsError) {
            toastError(`Error while fetching topics`, topicsError)
        }
    }, [activePaperCategoriesError, subjectsError, topicsError])

    const paperCategoriesOptions = useMemo(() => {
        if (!activePaperCategories) return []
        return activePaperCategories?.map((category) => ({
            label: category.paper_category_title,
            value: category.paper_category_id,
            paper_type: category.paper_type
        }))
    }, [activePaperCategories])

    const subjectOptions = useMemo(() => {
        if (!subjects) return []
        return subjects?.map((subject) => ({
            label: subject.subject_name,
            value: subject.subject_id
        }))
    }, [subjects])

    const topicOptions = useMemo(() => {
        if (!topics) return []
        return topics?.map((topic) => ({
            label: topic.topic_name,
            value: topic.topic_id
        }))
    }, [topics])

    const handleOpenPaperGroupForm = () => {
        setShowPaperGroupForm(true)
        setIsPaperGroupEdit(false)
        setSelectedPaperGroup(null)
    }

    const handleClosePaperGroupForm = () => {
        setShowPaperGroupForm(false)
        setIsPaperGroupEdit(false)
        setSelectedPaperGroup(null)
    }

    return (
        <TabsContent value="paper-groups" className="w-full">
            <PaperGroupForm isEdit={isPaperGroupEdit} isOpen={showPaperGroupForm} onHide={handleClosePaperGroupForm} selectedData={selectedPaperGroup} paperCategoriesOptions={paperCategoriesOptions} subjectOptions={subjectOptions} topicOptions={topicOptions} optionsLoading={activePaperCategoriesLoading || subjectsLoading || topicsLoading} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenPaperGroupForm}><Plus size={16} />Add Paper Group</Button>
                </div>
                <Separator />
                <div className=''>
                    <PaperGroupTable setSelectedPaperGroup={setSelectedPaperGroup} setIsPaperGroupEdit={setIsPaperGroupEdit} setShowPaperGroupForm={setShowPaperGroupForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

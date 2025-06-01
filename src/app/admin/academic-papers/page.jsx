"use client"

import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import AcademicPaperForm from './components/AcademicPaperForm'
import AcademicPaperTable from './components/AcademicPaperTable'
import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS as BOARD_QUERY_KEYS } from '../education-boards/utils/constants'
import { QUERY_KEYS as SUBJECT_QUERY_KEYS } from '../subjects/utils/constants'
import { QUERY_KEYS as PAPER_GROUPS_QUERY_KEYS } from '../paper-groups/utils/constants'
import { QUERY_KEYS as SCHOOL_QUERY_KEYS } from '../schools/utils/constants'
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from '../topics/utils/constants'
import { getAllEducationBoards } from '@/services/educationBoards.services'
import { getAllSubjects } from '@/services/subjects.services'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { toastError } from '@/utils/toast.utils'
import { getActivePaperGroups } from '@/services/paperGroups.services'
import { getActiveSchools } from '@/services/schools.services'
import { getActiveQuestionTopics } from '@/services/questionTopics.services'

const page = () => {

    const [showPaperForm, setShowPaperForm] = useState(false)
    const [selectedPaper, setSelectedPaper] = useState(null)
    const [isPaperEdit, setIsPaperEdit] = useState(false)

    const { data: boards, isLoading: boardsLoading, error: boardsError } = useQuery({
        queryKey: BOARD_QUERY_KEYS.BOARDS,
        queryFn: getAllEducationBoards,
        select: data => data.data.result
    })

    const { data: subjects, isLoading: subjectsLoading, error: subjectsError } = useQuery({
        queryKey: SUBJECT_QUERY_KEYS.SUBJECTS,
        queryFn: getAllSubjects,
        select: data => data.data.result
    })

    const { data: paperGroups, isLoading: paperGroupLoading, error: paperGroupError } = useQuery({
        queryKey: PAPER_GROUPS_QUERY_KEYS.ACTIVE_PAPER_GROUPS,
        queryFn: getActivePaperGroups,
        select: data => data.data.result
    })

    const { data: schools, isLoading: schoolsLoading, error: schoolsError } = useQuery({
        queryKey: SCHOOL_QUERY_KEYS.ACTIVE_SCHOOLS,
        queryFn: getActiveSchools,
        select: data => data.data.result
    })

    const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
        queryKey: TOPIC_QUERY_KEYS.ACTIVE_TOPICS,
        queryFn: getActiveQuestionTopics,
        select: data => data.data.result
    })

    useEffect(() => {
        if (boardsError) {
            toastError("Error while fetching education boards", boardsError)
        }
        if (subjectsError) {
            toastError("Error while fetching subjects", subjectsError)
        }
        if (paperGroupError) {
            toastError("Error while fetching paper groups", paperGroupError)
        }
        if (schoolsError) {
            toastError("Error while fetching schools", schoolsError)
        }
        if (topicsError) {
            toastError("Error while fetching topics", topicsError)
        }
    }, [boardsError, subjectsError, paperGroupError, schoolsError, topicsError])

    const boardOptions = useMemo(() => {
        if (boards) {
            return boards.map(board => {
                return {
                    value: board.education_board_id,
                    label: board.board_name
                }
            })
        }
        return []
    }, [boards])

    const subjectOptions = useMemo(() => {
        if (subjects) {
            return subjects.map(subject => {
                return {
                    value: subject.subject_id,
                    label: subject.subject_name
                }
            })
        }
        return []
    }, [subjects])

    const paperGroupsOptions = useMemo(() => {
        if (paperGroups) {
            return paperGroups.map(group => ({
                value: group.paper_group_id,
                label: group.paper_group_title
            }))
        }
        return []
    }, [paperGroups])

    const schoolOptions = useMemo(() => {
        if (schools) {
            return schools.map(school => ({
                value: school.school_id,
                label: school.school_name
            }))
        }
        return []
    }, [schools])

    const topicOptions = useMemo(() => {
        if (!topics) return []
        return topics?.map((topic) => ({
            label: topic.topic_name,
            value: topic.topic_id
        }))
    }, [topics])

    const handleOpenPaperForm = () => {
        setShowPaperForm(true)
        setIsPaperEdit(false)
        setSelectedPaper(null)
    }

    const handleClosePaperForm = () => {
        setShowPaperForm(false)
        setIsPaperEdit(false)
        setSelectedPaper(null)
    }

    return (
        <TabsContent value="academic-papers" className="w-full">
            <AcademicPaperForm
                isEdit={isPaperEdit}
                isOpen={showPaperForm}
                onHide={handleClosePaperForm}
                selectedData={selectedPaper}
                educationBoardOptions={boardOptions}
                subjectOptions={subjectOptions}
                paperGroupsOptions={paperGroupsOptions}
                schoolOptions={schoolOptions}
                topicOptions={topicOptions}
                isOptionsLoading={boardsLoading || subjectsLoading || paperGroupLoading || schoolsLoading || topicsLoading}
            />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenPaperForm}><Plus size={16} />Add Paper</Button>
                </div>
                <Separator />
                <div className=''>
                    <AcademicPaperTable
                        setSelectedPaper={setSelectedPaper}
                        setIsPaperEdit={setIsPaperEdit}
                        setShowPaperForm={setShowPaperForm}
                        topicOptions={topicOptions}
                    />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

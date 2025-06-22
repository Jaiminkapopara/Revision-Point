"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/react-query'
import { getAllEducationBoards } from '@/services/educationBoards.services'
import { QUERY_KEYS as BOARD_QUERY_KEYS } from '../../../education-boards/utils/constants'
import { toastError } from '@/utils/toast.utils'
import ExamForm from './components/ExamForm'
import ExamTable from './components/ExamTable'

const page = () => {

    const [showExamForm, setShowExamForm] = useState(false)
    const [selectedExam, setSelectedExam] = useState(null)
    const [isExamEdit, setIsExamEdit] = useState(false)

    const { data: boards, isLoading: boardsLoading, error: boardsError } = useQuery({
        queryKey: BOARD_QUERY_KEYS.BOARDS,
        queryFn: getAllEducationBoards,
        select: data => data.data.result
    })

    useEffect(() => {
        if (boardsError) {
            toastError(`Error fetching boards`, boardsError);
        }
    }, [boardsError])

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

    const handleOpenExamForm = () => {
        setShowExamForm(true)
        setIsExamEdit(false)
        setSelectedExam(null)
    }

    const handleCloseExamForm = () => {
        setShowExamForm(false)
        setIsExamEdit(false)
        setSelectedExam(null)
    }

    return (
        <TabsContent value="exam" className="w-full">
            <ExamForm isEdit={isExamEdit} isOpen={showExamForm} onHide={handleCloseExamForm} selectedData={selectedExam} boardOptions={boardOptions}/>
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenExamForm}><Plus size={16} />Add Exam</Button>
                </div>
                <Separator />
                <div className=''>
                    <ExamTable setSelectedExam={setSelectedExam} setIsExamEdit={setIsExamEdit} setShowExamForm={setShowExamForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

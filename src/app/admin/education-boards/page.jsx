"use client"

import { TabsContent } from '@/components/ui/tabs'
import React, { useState } from 'react'
import EducationBoardForm from './components/EducationBoardForm'
import EducationBoardTable from './components/EducationBoardTable'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const page = () => {

    const [showBoardForm, setShowBoardForm] = useState(false)
    const [selectedBoard, setSelectedBoard] = useState(null)
    const [isBoardEdit, setIsBoardEdit] = useState(false)

    const handleOpenBoardForm = () => {
        setShowBoardForm(true)
        setIsBoardEdit(false)
        setSelectedBoard(null)
    }

    const handleCloseBoardForm = () => {
        setShowBoardForm(false)
        setIsBoardEdit(false)
        setSelectedBoard(null)
    }

    return (
        <TabsContent value="education-boards" className="w-full">
            <EducationBoardForm isEdit={isBoardEdit} isOpen={showBoardForm} onHide={handleCloseBoardForm} selectedData={selectedBoard} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenBoardForm}><Plus size={16} />Add Board</Button>
                </div>
                <Separator />
                <div className=''>
                    <EducationBoardTable setSelectedBoard={setSelectedBoard} setIsBoardEdit={setIsBoardEdit} setShowBoardForm={setShowBoardForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

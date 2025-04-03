"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import SubjectTable from './components/SubjectTable'
import SubjectForm from './components/SubjectForm'
import { Separator } from '@/components/ui/separator'

const page = () => {

    const [showSubjectForm, setShowSubjectForm] = useState(false)
    const [selectedSubject, setSelectedSubject] = useState(null)
    const [isSubjectEdit, setIsSubjectEdit] = useState(false)

    const handleOpenSubjectForm = () => {
        setShowSubjectForm(true)
        setIsSubjectEdit(false)
        setSelectedSubject(null)
    }

    const handleCloseSubjectForm = () => {
        setShowSubjectForm(false)
        setIsSubjectEdit(false)
        setSelectedSubject(null)
    }

    return (
        <TabsContent value="subjects" className="w-full">
            <SubjectForm isEdit={isSubjectEdit} isOpen={showSubjectForm} onHide={handleCloseSubjectForm} selectedData={selectedSubject} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenSubjectForm}><Plus size={16} />Add Subject</Button>
                </div>
                <Separator />
                <div className=''>
                    <SubjectTable setSelectedSubject={setSelectedSubject} setIsSubjectEdit={setIsSubjectEdit} setShowSubjectForm={setShowSubjectForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

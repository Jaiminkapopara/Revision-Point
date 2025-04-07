"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Separator } from '@/components/ui/separator'
import SchoolForm from './components/SchoolForm'
import SchoolTable from './components/SchoolTable'

const page = () => {

    const [showSchoolForm, setShowSchoolForm] = useState(false)
    const [selectedSchool, setSelectedSchool] = useState(null)
    const [isSchoolEdit, setIsSchoolEdit] = useState(false)

    const handleOpenSchoolForm = () => {
        setShowSchoolForm(true)
        setIsSchoolEdit(false)
        setSelectedSchool(null)
    }

    const handleCloseSchoolForm = () => {
        setShowSchoolForm(false)
        setIsSchoolEdit(false)
        setSelectedSchool(null)
    }

    return (
        <TabsContent value="schools" className="w-full">
            <SchoolForm isEdit={isSchoolEdit} isOpen={showSchoolForm} onHide={handleCloseSchoolForm} selectedData={selectedSchool} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenSchoolForm}><Plus size={16} />Add School</Button>
                </div>
                <Separator />
                <div className=''>
                    <SchoolTable setSelectedSchool={setSelectedSchool} setIsSchoolEdit={setIsSchoolEdit} setShowSchoolForm={setShowSchoolForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

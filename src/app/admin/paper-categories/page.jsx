"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import PaperCategoryTable from './components/PaperCategoryTable'
import { Separator } from '@/components/ui/separator'
import PaperCategoryForm from './components/PaperCategoryForm'

const page = () => {

    const [showPaperCategoryForm, setShowPaperCategoryForm] = useState(false)
    const [selectedPaperCategory, setSelectedPaperCategory] = useState(null)
    const [isPaperCategoryEdit, setIsPaperCategoryEdit] = useState(false)

    const handleOpenPaperCategoryForm = () => {
        setShowPaperCategoryForm(true)
        setIsPaperCategoryEdit(false)
        setSelectedPaperCategory(null)
    }

    const handleClosePaperCategoryForm = () => {
        setShowPaperCategoryForm(false)
        setIsPaperCategoryEdit(false)
        setSelectedPaperCategory(null)
    }

    return (
        <TabsContent value="paper-categories" className="w-full">
            <PaperCategoryForm isEdit={isPaperCategoryEdit} isOpen={showPaperCategoryForm} onHide={handleClosePaperCategoryForm} selectedData={selectedPaperCategory} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenPaperCategoryForm}><Plus size={16} />Add Paper Category</Button>
                </div>
                <Separator />
                <div className=''>
                    <PaperCategoryTable setSelectedPaperCategory={setSelectedPaperCategory} setIsPaperCategoryEdit={setIsPaperCategoryEdit} setShowPaperCategoryForm={setShowPaperCategoryForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

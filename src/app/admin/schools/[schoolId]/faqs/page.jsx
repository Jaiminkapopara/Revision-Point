"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Separator } from '@/components/ui/separator'
import FAQForm from './components/FAQForm'
import FAQTable from './components/FAQTable'

const page = () => {

    const [showFAQForm, setShowFAQForm] = useState(false)
    const [selectedFAQ, setSelectedFAQ] = useState(null)
    const [isFAQEdit, setIsFAQEdit] = useState(false)

    const handleOpenFAQForm = () => {
        setShowFAQForm(true)
        setIsFAQEdit(false)
        setSelectedFAQ(null)
    }

    const handleCloseFAQForm = () => {
        setShowFAQForm(false)
        setIsFAQEdit(false)
        setSelectedFAQ(null)
    }

    return (
        <TabsContent value="faqs" className="w-full">
            <FAQForm isEdit={isFAQEdit} isOpen={showFAQForm} onHide={handleCloseFAQForm} selectedData={selectedFAQ} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenFAQForm}><Plus size={16} />Add FAQ</Button>
                </div>
                <Separator />
                <div className=''>
                    <FAQTable setSelectedFAQ={setSelectedFAQ} setIsFAQEdit={setIsFAQEdit} setShowFAQForm={setShowFAQForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

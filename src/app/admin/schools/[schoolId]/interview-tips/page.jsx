"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Separator } from '@/components/ui/separator'
import TipForm from './components/TipForm'
import TipTable from './components/TipTable'

const page = () => {

    const [showTipForm, setShowTipForm] = useState(false)
    const [selectedTip, setSelectedTip] = useState(null)
    const [isTipEdit, setIsTipEdit] = useState(false)

    const handleOpenTipForm = () => {
        setShowTipForm(true)
        setIsTipEdit(false)
        setSelectedTip(null)
    }

    const handleCloseTipForm = () => {
        setShowTipForm(false)
        setIsTipEdit(false)
        setSelectedTip(null)
    }

    return (
        <TabsContent value="interview-tips" className="w-full">
            <TipForm isEdit={isTipEdit} isOpen={showTipForm} onHide={handleCloseTipForm} selectedData={selectedTip} />
            <div className='space-y-1'>
                <div className='flex justify-end gap-2'>
                    <Button variant="add" onClick={handleOpenTipForm}><Plus size={16} />Add Interview Tip</Button>
                </div>
                <Separator />
                <div className=''>
                    <TipTable setSelectedTip={setSelectedTip} setIsTipEdit={setIsTipEdit} setShowTipForm={setShowTipForm} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

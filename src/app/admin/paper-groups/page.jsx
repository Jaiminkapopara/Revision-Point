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

const page = () => {

    const [showPaperGroupForm, setShowPaperGroupForm] = useState(false)
    const [selectedPaperGroup, setSelectedPaperGroup] = useState(null)
    const [isPaperGroupEdit, setIsPaperGroupEdit] = useState(false)

    const { data: activePaperCategories, isLoading: activePaperCategoriesLoading, error: activePaperCategoriesError} = useQuery({
        queryKey: PAPER_CATEGORIES_QUERY_KEYS.ACTIVE_PAPER_CATEGORIES,
        queryFn: getActivePaperCategories
    })

    useEffect(() => {
        if(activePaperCategoriesError){
            toastError(`Error while fetching active paper categories`, activePaperCategoriesError)
        }
    }, [activePaperCategoriesError])

    const paperCategoriesOptions = useMemo(() => {
        if(!activePaperCategories?.data?.result) return []
        return activePaperCategories?.data?.result?.map((category) => ({
            label: category.paper_category_title,
            value: category.paper_category_id
        }))
    }, [activePaperCategories])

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
            <PaperGroupForm isEdit={isPaperGroupEdit} isOpen={showPaperGroupForm} onHide={handleClosePaperGroupForm} selectedData={selectedPaperGroup} paperCategoriesLoading={activePaperCategoriesLoading} paperCategoriesOptions={paperCategoriesOptions}/>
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

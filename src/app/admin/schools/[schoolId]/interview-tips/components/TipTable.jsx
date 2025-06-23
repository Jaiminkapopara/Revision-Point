import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { QUERY_KEYS } from '../utils/constants'
import CommonTable from '@/components/common/Table'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { toastError } from '@/utils/toast.utils'
import { Button } from '@/components/ui/button'
import { Info, Pencil } from 'lucide-react'
import RowDetailsModal from '@/components/common/RowDetailsModal'
import CatLoader from '@/components/loaders/CatLoader'
import { getSchoolExamsBySchoolId, getSchoolInterviewTipsBySchoolId } from '@/services/schools.services'
import { useParams } from 'next/navigation'
import { format } from 'date-fns'

const TipTable = ({ setSelectedTip, setIsTipEdit, setShowTipForm }) => {

  const { schoolId } = useParams();

  const [selectedRawData, setSelectedRawData] = useState()

  const { data: tips, isLoading: tipsLoading, error: tipsError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOL_INTERVIEW_TIPS_BY_SCHOOL_ID(schoolId),
    queryFn: () => getSchoolInterviewTipsBySchoolId({ schoolId }),
    enabled: !!schoolId
  })

  useEffect(() => {
    if (tipsError) {
      toastError(`Error while fetching tips`, tipsError)
    }
  }, [tipsError])

  const handleInfoClick = (row) => {
    setSelectedRawData(row)
  }

  const handleEdit = (row) => {
    setSelectedTip(row)
    setIsTipEdit(true)
    setShowTipForm(true)
  }

  const columns = useMemo(() => [
    {
      header: "Title",
      accessorKey: "tip_title",
    },
    {
      header: "Content",
      accessorKey: "tip_content",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ cell, row }) => (
        <div>
          <Button size='icon' type='button' variant="ghost" className="rounded-full text-indigo-500 dark:text-indigo-700 hover:bg-indigo-500/20 dark:hover:bg-indigo-700/20 hover:text-indigo-600 dark:hover:text-indigo-600" onClick={() => handleInfoClick(row?.original)}>
            <Info size={16} />
          </Button>
          <Button size='icon' type='button' variant="ghost" className="rounded-full text-green-500 dark:text-green-700 hover:bg-green-500/20 dark:hover:bg-green-700/20 hover:text-green-600 dark:hover:text-green-600" onClick={() => handleEdit(row?.original)}>
            <Pencil size={16} />
          </Button>
        </div>
      ),
    },
  ], []);

  const tableInstance = useReactTable({
    columns,
    data: tips?.data?.result || [],
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    autoResetPageIndex: false,
    autoResetExpanded: false,
  });

  return (
    <div className="space-y-2">
      {(tipsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> :
        <>
          <RowDetailsModal title={"Interview Tip Details"} data={selectedRawData} isOpen={!!selectedRawData} onClose={setSelectedRawData} />
          <CommonTable table={tableInstance} />
          <div className="my-2 py-2 border-t">
            <DataTablePagination table={tableInstance} count={10} />
          </div>
        </>}
    </div>
  )
}

export default TipTable

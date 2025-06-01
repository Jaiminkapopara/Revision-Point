import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { QUERY_KEYS } from '../utils/constants'
import CommonTable from '@/components/common/Table'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { toastError } from '@/utils/toast.utils'
import { Chip } from '@/components/ui/chip'
import { Button } from '@/components/ui/button'
import { Info, Pencil } from 'lucide-react'
import RowDetailsModal from '@/components/common/RowDetailsModal'
import CatLoader from '@/components/loaders/CatLoader'
import { getAllPaperGroups } from '@/services/paperGroups.services'

const PaperGroupTable = ({ setSelectedPaperGroup, setIsPaperGroupEdit, setShowPaperGroupForm }) => {

  const [selectedRawData, setSelectedRawData] = useState()

  const { data: paperGroups, isLoading: paperGroupsLoading, error: paperGroupsError } = useQuery({
    queryKey: QUERY_KEYS.PAPER_GROUPS,
    queryFn: getAllPaperGroups
  })

  useEffect(() => {
    if (paperGroupsError) {
      toastError(`Error while fetching paper groups`, paperGroupsError)
    }
  }, [paperGroupsError])

  const handleInfoClick = (row) => {
    setSelectedRawData(row)
  }

  const handleEdit = (row) => {
    setSelectedPaperGroup(row)
    setIsPaperGroupEdit(true)
    setShowPaperGroupForm(true)
  }

  const columns = useMemo(() => [
    {
      header: "Title",
      accessorKey: "paper_group_title",
    },
    {
      header: "Description",
      accessorKey: "paper_group_description",
    },
    {
      header: "Paper Category",
      accessorKey: "paper_category_title",
    },
    {
      header: "Subject",
      accessorKey: "subject_name",
    },
    {
      header: "Paper Group Price",
      accessorKey: "price",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ cell }) => (
        cell?.getValue() === 'active' ? (
          <Chip className='gap-1' variant='light' color='green' radius='md' size='sm' border='none'><span>Active</span></Chip>
        ) : (
          <Chip className='gap-1' variant='light' color='red' radius='md' size='sm' border='none'><span>Inactive</span></Chip>
        )

      ),
    }, {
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
    data: paperGroups?.data?.result || [],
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
      {(paperGroupsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> :
        <>
          <RowDetailsModal title={"Subject Details"} data={selectedRawData} isOpen={!!selectedRawData} onClose={setSelectedRawData} />
          <CommonTable table={tableInstance} />
          <div className="my-2 py-2 border-t">
            <DataTablePagination table={tableInstance} count={10} />
          </div>
        </>}
    </div>
  )
}

export default PaperGroupTable

import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { QUERY_KEYS } from '../utils/constants'
import CommonTable from '@/components/common/Table'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { toastError } from '@/utils/toast.utils'
import { Chip } from '@/components/ui/chip'
import { Button } from '@/components/ui/button'
import { Info, Pencil, SquareArrowOutUpRight } from 'lucide-react'
import RowDetailsModal from '@/components/common/RowDetailsModal'
import CatLoader from '@/components/loaders/CatLoader'
import { getAllAcademicPapers } from '@/services/academicPapers.services'
import { redirect, usePathname, useRouter } from 'next/navigation'

const AcademicPaperTable = ({ setSelectedPaper, setIsPaperEdit, setShowPaperForm }) => {

  const router = useRouter();
  const pathname = usePathname();

  const [selectedRawData, setSelectedRawData] = useState()

  const { data: papers, isLoading: papersLoading, error: papersError } = useQuery({
    queryKey: QUERY_KEYS.PAPERS,
    queryFn: getAllAcademicPapers
  })

  useEffect(() => {
    if (papersError) {
      toastError(`Error while fetching papers`, papersError)
    }
  }, [papersError])

  const handleInfoClick = (row) => {
    setSelectedRawData(row)
  }

  const handleEdit = (row) => {
    setSelectedPaper(row)
    setIsPaperEdit(true)
    setShowPaperForm(true)
  }

  const columns = useMemo(() => [
    {
      header: "",
      accessorKey: "paper_id",
      enableSorting: false,
      cell: ({ cell }) => (
        <Button size="icon" variant="ghost" className="text-blue-500" onClick={() => router.push(`${pathname}/${cell.row.original.paper_id}`)}>
          <SquareArrowOutUpRight size={16}/>
        </Button>
      )
    },
    {
      header: "Paper Title",
      accessorKey: "paper_title",
      cell: ({ cell }) => (
        <div className="flex items-center gap-2 min-w-40">{cell.getValue()}</div>
      ),
      enableSorting: false
    },
    {
      header: "Description",
      accessorKey: "paper_description",
      enableSorting: false
    },
    {
      header: "Group",
      accessorKey: "paper_group_title",
      enableSorting: false
    },
    {
      header: "Board",
      accessorKey: "board_name",
      enableSorting: false
    },
    {
      header: "School",
      accessorKey: "school_name",
      enableSorting: false
    },
    {
      header: "Subject",
      accessorKey: "subject_name",
      enableSorting: false
    },
    {
      header: "Paper Year",
      accessorKey: "paper_year",
    },
    {
      header: "Difficulty Level",
      accessorKey: "difficulty_level",
      enableSorting: false
    },
    {
      header: "Paper Type",
      accessorKey: "paper_type",
      enableSorting: false
    },
    {
      header: "Duration",
      accessorKey: "duration",
    },
    {
      header: "Total Marks",
      accessorKey: "total_marks",
    },
    {
      header: "Is Premium",
      accessorKey: "is_premium",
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
      enableSorting: false
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ cell, row }) => (
        <div className='flex '>
          <Button size='icon' type='button' variant="ghost" className="rounded-full text-indigo-500 dark:text-indigo-700 hover:bg-indigo-500/20 dark:hover:bg-indigo-700/20 hover:text-indigo-600 dark:hover:text-indigo-600" onClick={() => handleInfoClick(row?.original)}>
            <Info size={16} />
          </Button>
          <Button size='icon' type='button' variant="ghost" className="rounded-full text-green-500 dark:text-green-700 hover:bg-green-500/20 dark:hover:bg-green-700/20 hover:text-green-600 dark:hover:text-green-600" onClick={() => handleEdit(row?.original)}>
            <Pencil size={16} />
          </Button>
        </div>
      ),
      enableSorting: false
    },
  ], []);

  const tableInstance = useReactTable({
    columns,
    data: papers?.data?.result || [],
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
    <div className="space-y-2 flex flex-col justify-center items-center w-full">
      {(papersLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> :
        <>
          <RowDetailsModal title={"Paper Details"} data={selectedRawData} isOpen={!!selectedRawData} onClose={setSelectedRawData} />
          <CommonTable table={tableInstance} tableBodyClassName="overflow-x-auto max-w-[95dvw]" />
          <div className="my-2 py-2 border-t w-full">
            <DataTablePagination table={tableInstance} count={10} />
          </div>
        </>}
    </div>
  )
}

export default AcademicPaperTable

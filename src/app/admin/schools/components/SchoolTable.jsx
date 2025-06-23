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
import { getAllSchools } from '@/services/schools.services'
import { useRouter, usePathname } from 'next/navigation'
import Image from 'next/image'

const SchoolTable = ({ setSelectedSchool, setIsSchoolEdit, setShowSchoolForm }) => {

  const router = useRouter()
  const pathname = usePathname()

  const [selectedRawData, setSelectedRawData] = useState()

  const { data: schools, isLoading: schoolsLoading, error: schoolsError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOLS,
    queryFn: getAllSchools
  })

  useEffect(() => {
    if (schoolsError) {
      toastError(`Error while fetching schools`, schoolsError)
    }
  }, [schoolsError])

  const handleInfoClick = (row) => {
    setSelectedRawData(row)
  }

  const handleEdit = (row) => {
    setSelectedSchool(row)
    setIsSchoolEdit(true)
    setShowSchoolForm(true)
  }

  const columns = useMemo(() => [
    {
      header: "",
      accessorKey: "school_id",
      cell: ({ cell }) => (
        <Button size="icon" variant="ghost" className="text-blue-500" onClick={() => router.push(`${pathname}/${cell.row.original.school_id}`)}>
          <SquareArrowOutUpRight size={16} />
        </Button>
      ),
      enableSorting: false
    },
    {
      header: "Logo",
      accessorKey: "logo_url",
      cell: ({ cell }) => (
        <Image
          src={cell?.getValue()}
          alt="Logo"
          width={50}
          height={50}
          className="object-cover rounded-md"
          unoptimized
        />
      ),
      enableSorting: false
    },
    {
      header: "Name",
      accessorKey: "school_name",
    },
    {
      header: "Description",
      accessorKey: "school_description",
    },
    {
      header: "Website URL",
      accessorKey: "website_url",
    },
    {
      header: "Contact Number",
      accessorKey: "contact_number",
    },
    {
      header: "Contact Email",
      accessorKey: "contact_email",
    },
    {
      header: "Location",
      accessorKey: "location",
    },
    {
      header: "Year of Establishment",
      accessorKey: "year_of_establishment",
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
    data: schools?.data?.result || [],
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
      {(schoolsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> :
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

export default SchoolTable

"use client"

import { TabsContent } from '@/components/ui/tabs'
import { useEffect } from 'react'
import { QUERY_KEYS } from './utils/constants'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import { getAllContacts } from '@/services/contacts.services'
import CatLoader from '@/components/loaders/CatLoader'
import CommonTable from '@/components/common/Table'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, getFacetedRowModel, getFacetedUniqueValues } from '@tanstack/react-table'
import { format } from 'date-fns'

const page = () => {

    const { data: contacts, isLoading: contactsLoading, error: contactsError } = useQuery({
        queryKey: QUERY_KEYS.CONTACTS,
        queryFn: getAllContacts,
        select: (data) => data?.data?.result || [],
    })

    useEffect(() => {
        if (contactsError) {
            toastError(`Error while fetching contacts`, contactsError)
        }
    }, [contactsError])

    const columns = [
        {
            accessorKey: "first_name",
            header: "First Name",
            enableSorting: false,
        },
        {
            accessorKey: "last_name",
            header: "Last Name",
            enableSorting: false,
        },
        {
            accessorKey: "whatsapp_number",
            header: "WhatsApp Number",
            enableSorting: false,
        },
        {
            accessorKey: "email",
            header: "Email",
            enableSorting: false,
        },
        {
            accessorKey: "message",
            header: "Message",
            enableSorting: false,
        },
        {
            accessorKey: "created_at",
            header: "Created At",
            enableSorting: false,
            cell: ({ cell }) => format(cell?.getValue(), "dd/MM/yyyy HH:mm:ss"),
        }
    ]

    const tableInstance = useReactTable({
        columns,
        data: contacts || [],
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
        <TabsContent value="contacts" className="w-full">
            {contactsLoading ? <div className="flex justify-center items-center"><CatLoader /></div> :
                <div className="pt-2">
                    <CommonTable table={tableInstance} />
                    <div className="my-2 py-2 border-t">
                        <DataTablePagination table={tableInstance} count={10} />
                    </div>
                </div>}
        </TabsContent>
    )
}

export default page

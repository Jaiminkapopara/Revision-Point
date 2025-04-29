"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import { getPurchaseHistoryByUserId } from '@/services/purchaseHistory.services'
import { QUERY_KEYS } from './components/constants'
import { useUser } from '@/contexts/UserProvider'
import { Chip } from '@/components/ui/chip'
import { flexRender, getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { BadgeDollarSign, Banknote, BookOpen, ChevronDown, ChevronUp, Coins, HandCoins } from 'lucide-react'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { cn } from '@/lib/utils'

const page = () => {

    const { user } = useUser()

    const { data: history, isLoading: historyLoading, error: historyError } = useQuery({
        queryKey: QUERY_KEYS.PURCHASE_HISTORY,
        queryFn: () => getPurchaseHistoryByUserId({ userId: user?.user_id }),
        enabled: !!user?.user_id,
        select: data => data?.data?.result
    })

    useEffect(() => {
        if (historyError) {
            toastError("Error while fetching purchase history", historyError)
        }
    }, [historyError])

    const columns = useMemo(() => [
        {
            header: <div className="flex items-center gap-2"><BookOpen size={18} />Paper Group</div>,
            accessorKey: "paper_group_title",
            cell: ({ cell }) => {
                return <div>{cell.getValue() || '-'}</div>
            },
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><HandCoins size={18} />Purchase Method</div>,
            accessorKey: "purchase_method",
            cell: ({ cell }) => {
                return <div>
                    {cell.getValue() === "coin" && <Chip className='gap-1' variant='light' color="yellow" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Coins size={18} />Coins</span></Chip>}
                    {cell.getValue() === "money" && <Chip className='gap-1' variant='light' color="green" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Banknote size={18} />Money</span></Chip>}
                </div>
            },
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><BadgeDollarSign size={18} />Amount</div>,
            accessorKey: "amount",
            cell: ({ cell }) => <div>{cell.row.original.paper_group_title || '-'}</div>,
            cell: ({ cell }) => <Chip className='gap-1' variant='light' color="green" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Banknote size={18} />{cell.getValue() || '-'}</span></Chip>,
            filterFn: (row, id, value) => value.includes(row.getValue(id)),

            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><Coins size={18} />Coins</div>,
            accessorKey: "coins_spent",
            cell: ({ cell }) => <Chip className='gap-1' variant='light' color="yellow" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Coins size={18} />{cell.getValue() || '-'}</span></Chip>,
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
    ], []);

    const tableInstance = useReactTable({
        columns,
        data: history || [],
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
        <TabsContent value="purchase-history" className="w-full">
            <div className="border rounded-xl shadow overflow-hidden">
                <Table className='table relative w-full border-collapse rounded-xl' parentClassName='max-h-[69dvh]'>
                    <TableHeader className='text-xs sticky z-10 top-0 uppercase'>
                        {tableInstance.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className='text-left bg-muted'>
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        style={{
                                            width: header.column.columnDef
                                                .enableResizing
                                                ? header.getSize()
                                                : "auto",
                                        }}
                                    >
                                        {header.isPlaceholder ? null : (
                                            <div
                                                {...{
                                                    className: header.column.getCanSort() ? 'cursor-pointer select-none text-nowrap flex item-center gap-2 ' : '',
                                                    onClick: header.column.getToggleSortingHandler(),
                                                }}
                                            >
                                                <div className=" flex items-center">{flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}</div>
                                                {header.column.getCanSort() ? (
                                                    <div className="-space-y-2">
                                                        <ChevronUp
                                                            className={cn(
                                                                'size-4',
                                                                header.column.getIsSorted() === 'desc'
                                                                    ? 'opacity-30'
                                                                    : '',
                                                            )}
                                                            aria-hidden={true}
                                                        />
                                                        <ChevronDown
                                                            className={cn(
                                                                'size-4',
                                                                header.column.getIsSorted() === 'asc'
                                                                    ? 'opacity-30'
                                                                    : '',
                                                            )}
                                                            aria-hidden={true}
                                                        />
                                                    </div>
                                                ) : null}

                                            </div>
                                        )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {tableInstance.getRowModel().rows?.length > 0 ? (
                            tableInstance.getRowModel().rows.map((row) => (
                                <TableRow key={row?.id} className={cn('')} data-state={row.getIsSelected() ? 'selected' : ''}>
                                    {row.getVisibleCells().map((cell, index) => {
                                        return (
                                            <TableCell key={cell.id} className={cn('relative py-2 [&:has([role=checkbox])]:pr-2')}>
                                                {index === 0 && row.getIsSelected() ? (
                                                    <div className="absolute inset-y-0 left-0 w-0.5 bg-indigo-600 dark:bg-indigo-500" />
                                                ) : null}
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext(),
                                                )}
                                            </TableCell>
                                        )
                                    })}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={tableInstance.getAllColumns().length}
                                    className="text-center py-4">
                                    No Data
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                <div className="py-2 border-t">
                    <DataTablePagination table={tableInstance} count={10} />
                </div>
            </div>
        </TabsContent>
    )
}

export default page

"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowDownRight, ArrowUpRight, BookOpen, ChevronDown, ChevronUp, Coins, Gamepad2, Gift, Repeat2, Shapes, ShoppingCart, Wallet } from 'lucide-react'
import { useUser } from '@/contexts/UserProvider'
import { getRevisionCoinTransactionsByUserId } from '@/services/revision-coin-transactions.services'
import { QUERY_KEYS, TRANSACTIONS_OPTIONS } from './components/constants'
import { Chip } from '@/components/ui/chip'
import { flexRender, getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { DataTablePagination } from '@/components/ui/table-pagination'

const page = () => {

    const { user } = useUser()

    const { data: transactions, isLoading: transactionsLoading, error: transactionsError } = useQuery({
        queryFn: () => getRevisionCoinTransactionsByUserId({ userId: user.user_id }),
        queryKey: QUERY_KEYS.COIN_TRANSACTIONS,
        enabled: !!user?.user_id,
        select: data => data.data.result
    })

    useEffect(() => {
        if (transactionsError) {
            toastError("Error while fetching coin transactions", transactionsError)
        }
    }, [transactionsError])

    const columns = useMemo(() => [
        {
            header: <div className="flex items-center gap-2"><Shapes size={18} />Source</div>,
            accessorKey: "source",
            cell: ({ cell }) => {
                return <div>
                    {cell.getValue() === "game" && <Chip className='gap-1' variant='light' color="purple" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Gamepad2 size={18} />Game</span></Chip>}
                    {cell.getValue() === "purchase" && <Chip className='gap-1' variant='light' color="orange" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><ShoppingCart size={18} />Purchase</span></Chip>}
                    {cell.getValue() === "redeem" && <Chip className='gap-1' variant='light' color="blue" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Wallet size={18} />Redeem</span></Chip>}
                    {cell.getValue() === "bonus" && <Chip className='gap-1' variant='light' color="pink" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><Gift size={18} />Bonus</span></Chip>}
                </div>
            },
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><Repeat2 size={18} />Transaction Type</div>,
            accessorKey: "transaction_type",
            cell: ({ cell }) => {
                return <div>
                    {cell.getValue() === "earn" && <Chip className='gap-1' variant='light' color="green" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><ArrowUpRight size={18} />Earn</span></Chip>}
                    {cell.getValue() === "spend" && <Chip className='gap-1' variant='light' color="orange" radius='md' size="sm" border='none'><span className='inline-flex gap-1 items-center justify-center'><ArrowDownRight size={18} />Spend</span></Chip>}
                </div>
            },
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><BookOpen size={18} />Paper Group</div>,
            accessorKey: "paper_group_id",
            cell: ({ cell }) => <div>{cell.row.original.paper_group_title || '-'}</div>,
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><Coins size={18} />Coins</div>,
            accessorKey: "coins",
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
    ], []);

    const tableInstance = useReactTable({
        columns,
        data: transactions || [],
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
        <TabsContent value="coins" className="w-full">
            <div className='flex flex-col gap-6'>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                    <Card className="py-0 bg-muted/20">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="bg-amber-100 dark:bg-amber-950 p-3 rounded-lg">
                                <Coins className="h-6 w-6 text-amber-500 dark:text-amber-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{user?.coins || 0}</p>
                                <p className="text-sm opacity-90">Coin Balance</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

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
            </div>
        </TabsContent>
    )
}

export default page

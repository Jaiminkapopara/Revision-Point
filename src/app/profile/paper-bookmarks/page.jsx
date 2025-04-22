"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError, toastSuccess } from '@/utils/toast.utils'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteBookmarkPaper, getUserBookmarkPapers } from '@/services/bookmarkPapers.services'
import { QUERY_KEYS } from './utils/constants'
import { QUERY_KEYS as SCHOOL_QUERY_KEYS } from '@/app/admin/schools/utils/constants'
import { BookmarkIcon, BookOpen, CalendarDays, ChevronDown, ChevronUp, Download, Medal, NotebookPen, Sparkles, Star, Timer } from 'lucide-react'
import { Chip } from '@/components/ui/chip'
import DownloadButton from '@/components/common/DownloadButton'
import { cn } from '@/lib/utils'
import { flexRender, getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import PaperTableToolbar from './components/PaperTableToolbar'
import { getActiveSchools } from '@/services/schools.services'
import CatLoader from '@/components/loaders/CatLoader'
import { useRouter } from 'next/navigation'

const columnsMapping = {
    paper_title: "Paper Title",
    school_id: "School",
    paper_year: "Year",
    difficulty_level: "Difficulty Level",
    duration: "Duration",
    total_marks: "Total Marks",
    actions: "Actions"
}

const page = () => {

    const queryclient = useQueryClient()
    const router = useRouter();

    const { data: bookmarkPapers, isLoading: bookmarkPapersLoading, error: bookmarkPapersError } = useQuery({
        queryKey: QUERY_KEYS.PAPER_BOOKMARKS,
        queryFn: getUserBookmarkPapers,
        select: data => data?.data?.result
    })

    const { data: schools, isLoading: schoolsLoading, error: schoolsError } = useQuery({
        queryKey: SCHOOL_QUERY_KEYS.ACTIVE_SCHOOLS,
        queryFn: getActiveSchools,
        select: data => data.data.result
    })

    useEffect(() => {
        if (bookmarkPapersError) {
            toastError("Error while fetching bookmark papers", bookmarkPapersError)
        }
        if (schoolsError) {
            toastError("Error while fetching schools", schoolsError)
        }
    }, [bookmarkPapersError, schoolsError])

    const removeBookmarkPaper = useMutation({
        mutationFn: deleteBookmarkPaper,
        onSuccess: () => {
            queryclient.invalidateQueries({ queryKey: QUERY_KEYS.PAPER_BOOKMARKS });
            toastSuccess("Paper bookmarked successfully removed");
        },
        onError: (error) => {
            toastError(`Error removing bookmarked question`, error);
        }
    })

    const handleBookmark = (data) => {
        removeBookmarkPaper.mutate({ bookmarkPaperId: data?.bookmark_id });
    }

    const schoolOptions = useMemo(() => {
        if (schools) {
            return schools.map(school => ({
                value: school.school_id,
                label: school.school_name
            }))
        }
        return []
    }, [schools])

    const columns = useMemo(() => [
        {
            header: <div className="flex items-center gap-2"><BookOpen size={18} />Paper Title</div>,
            accessorKey: "paper_title",
            cell: ({ cell }) => (
                <div className="flex items-center gap-2 min-w-40">{cell.getValue()}</div>
            ),
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><BookOpen size={18} />School</div>,
            accessorKey: "school_id",
            cell: ({ cell }) => (
                <div className="flex items-center gap-2 min-w-40">{cell.row.original.school_name}</div>
            ),
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><CalendarDays size={18} />Year</div>,
            accessorKey: "paper_year",
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
        },
        {
            header: <div className="flex items-center gap-2"><Medal size={18} />Difficulty Level</div>,
            accessorKey: "difficulty_level",
            cell: ({ cell }) => {
                const value = cell?.getValue();

                let color = 'default';
                if (value === 'hard') color = 'red';
                else if (value === 'moderate') color = 'yellow';
                else if (value === 'easy') color = 'green';

                return (
                    <Chip className="gap-1" variant="light" color={color} radius="md" size="sm" border="none">
                        <span className="capitalize">{value}</span>
                    </Chip>
                );
            },
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
            enableSorting: false
        },
        {
            header: <div className="flex items-center gap-2"><Timer size={18} />Duration</div>,
            accessorKey: "duration",
            cell: ({ cell }) => (
                <div className="flex items-center gap-2">{cell.getValue()} Min</div>
            ),
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
        },
        {
            header: <div className="flex items-center gap-2"><Star size={18} />Total Marks</div>,
            accessorKey: "total_marks",
            cell: ({ cell }) => (
                <div className="flex items-center gap-2">{cell.getValue()} Marks</div>
            ),
            filterFn: (row, id, value) => value.includes(row.getValue(id)),
        },
        {
            id: "actions",
            header: <div className="flex items-center gap-2"><Sparkles size={18} />Actions</div>,
            cell: ({ cell, row }) => (
                <div className='flex '>
                    {cell.row.original.paper_image_path && <DownloadButton size='icon' type='button' variant="ghost" className="rounded-full text-green-500 dark:text-green-700 hover:bg-green-500/20 dark:hover:bg-green-700/20 hover:text-green-600 dark:hover:text-green-600" fileUrl={cell.row.original.paper_image_path}>
                        <Download scale={18} />
                    </DownloadButton>}
                    <Button size='icon' type='button' variant="ghost" className="rounded-full text-blue-500 dark:text-blue-700 hover:bg-blue-500/20 dark:hover:bg-blue-700/20 hover:text-blue-600 dark:hover:text-blue-600" onClick={() => handleBookmark(cell.row.original)}>
                        <BookmarkIcon scale={18} className={cn("h-4 w-4", "fill-current")} />
                    </Button>
                    <Button size='icon' type='button' variant="ghost" className="rounded-full text-purple-500 dark:text-purple-700 hover:bg-purple-500/20 dark:hover:bg-purple-700/20 hover:text-purple-600 dark:hover:text-purple-600" onClick={() => router.push(`${window.location.origin}/papers/${cell.row.original.paper_category_id}/${cell.row.original.paper_group_id}/${cell.row.original.paper_id}`)}>
                        <NotebookPen scale={18} />
                    </Button>
                </div>
            ),
            enableSorting: false
        },
    ], []);

    const tableInstance = useReactTable({
        columns,
        data: bookmarkPapers || [],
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
        <TabsContent value="paper-bookmarks" className="w-full">
            <div className="flex flex-col gap-2 w-full items-center justify-start">
                {(bookmarkPapersLoading || schoolsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> : <div className='space-y-4 w-full max-w-[96dvw] md:max-w-[98dvw] xl:max-w-7xl mx-auto md:p-10 p-5 overflow-x-auto '>
                    <div className="px-2 overflow-x-auto">
                        <PaperTableToolbar table={tableInstance} columnsMapping={columnsMapping} originalData={bookmarkPapers} schoolOptions={schoolOptions} />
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
                    </div>
                </div>}
            </div>
        </TabsContent>
    )
}

export default page

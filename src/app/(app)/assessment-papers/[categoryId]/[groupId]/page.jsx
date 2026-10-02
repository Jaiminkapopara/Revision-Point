"use client"

import { toastError, toastSuccess } from "@/utils/toast.utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useMemo, useState } from "react"
import { QUERY_KEYS as PAPERS_QUERY_KEYS } from '@/app/admin/academic-papers/utils/constants'
import { QUERY_KEYS as PAPER_GROUPS_QUERY_KEYS } from '@/app/admin/paper-groups/utils/constants'
import { QUERY_KEYS as SCHOOL_QUERY_KEYS } from '@/app/admin/schools/utils/constants'
import { useParams, usePathname, useRouter } from "next/navigation"
import { getActiveAcademicPapersByGroupId, purchaseAcademicPaperByCoin } from "@/services/academicPapers.services"
import { Button } from "@/components/ui/button"
import { flexRender, getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BookmarkIcon, BookOpen, ChevronDown, ChevronUp, Download, Loader, Lock, LockOpen, Medal, NotebookPen, ShoppingCart, Sparkles, Star, Timer, Trophy, Wallet } from "lucide-react"
import CatLoader from "@/components/loaders/CatLoader"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { getPaperGroupById } from "@/services/paperGroups.services"
import { Chip } from "@/components/ui/chip"
import PaperTableToolbar from "./components/PaperTableToolbar"
import { getActiveSchools } from "@/services/schools.services"
import DownloadButton from "@/components/common/DownloadButton"
import { createBookmarkPaper, deleteBookmarkPaper } from "@/services/bookmarkPapers.services"
import { DataTablePagination } from "@/components/ui/table-pagination"
import { useUser } from "@/contexts/UserProvider"
import { Tooltip } from "@/components/ui/tremor/tremor-tooltip"
import { PurchaseModal } from "@/components/PurchaseModal"
import { QUERY_KEYS } from "@/utils/constants/query-keys"
import { convertPriceToCoins } from "@/utils/price-to-coin-converter"
import ShareButton from "@/components/share/ShareButton"
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants"

const columnsMapping = {
  paper_title: "Paper Title",
  difficulty_level: "Difficulty Level",
  duration: "Duration",
  total_marks: "Total Marks",
  is_premium: "Plan",
  price: "Price",
  is_academic_paper_purchased: "Purchased",
  actions: "Actions"
}

export default function Page() {

  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();
  const { groupId } = useParams()
  const { user } = useUser()

  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false)
  const [academicPaper, setAcademicPaper] = useState(null)

  const { data: activePapers, isLoading: activePapersLoading, error: activePapersError } = useQuery({
    queryKey: PAPERS_QUERY_KEYS.ACTIVE_PAPERS_BY_GROUP_ID(groupId),
    queryFn: () => getActiveAcademicPapersByGroupId({ paperGroupId: groupId }),
    select: data => data.data.result,
    enabled: !!groupId
  })

  const { data: paperGroup, isLoading: paperGroupLoading, error: paperGroupError } = useQuery({
    queryKey: PAPER_GROUPS_QUERY_KEYS.PAPER_GROUP_BY_ID(groupId),
    queryFn: () => getPaperGroupById({ paperGroupId: groupId }),
    select: data => data.data.result,
    enabled: !!groupId
  })

  const { data: schools, isLoading: schoolsLoading, error: schoolsError } = useQuery({
    queryKey: SCHOOL_QUERY_KEYS.ACTIVE_SCHOOLS,
    queryFn: getActiveSchools,
    select: data => data.data.result
  })

  useEffect(() => {
    if (activePapersError) {
      toastError(`Error while fetching papers`, activePapersError)
    }
    if (paperGroupError) {
      toastError(`Error while fetching paper group`, paperGroupError)
    }
    if (schoolsError) {
      toastError("Error while fetching schools", schoolsError)
    }
  }, [activePapersError, paperGroupError, schoolsError])

  const addBookmarkPaper = useMutation({
    mutationFn: createBookmarkPaper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PAPERS_QUERY_KEYS.ACTIVE_PAPERS_BY_GROUP_ID(groupId) });
      toastSuccess("Paper bookmarked successfully");
    },
    onError: (error) => {
      toastError("Error bookmarking paper", error);
    }
  })

  const removeBookmarkPaper = useMutation({
    mutationFn: deleteBookmarkPaper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PAPERS_QUERY_KEYS.ACTIVE_PAPERS_BY_GROUP_ID(groupId) });
      toastSuccess("Paper bookmarked successfully removed");
    },
    onError: (error) => {
      toastError(`Error removing bookmarked question`, error);
    }
  })

  const purchaseAcademicPaperByCoinMutation = useMutation({
    mutationFn: purchaseAcademicPaperByCoin,
    onSuccess: () => {
      toastSuccess("academic paper purchased successfully")
      setPurchaseModalOpen(false)
      queryClient.invalidateQueries({ queryKey: PAPERS_QUERY_KEYS.ACTIVE_PAPERS_BY_GROUP_ID(groupId) })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.COIN_DETAILS })
    },
    onError: (error) => {
      toastError(`Error while purchasing academic paper by coins`, error)
    }
  })

  const handleBookmark = (bookmarked, data) => {
    if (bookmarked) {
      removeBookmarkPaper.mutate({ bookmarkPaperId: data?.bookmark_id });
    } else {
      addBookmarkPaper.mutate({ body: { paper_id: data.paper_id } });
    }
  }

  const handleBuyPaper = (data) => {
    setPurchaseModalOpen(true)
    setAcademicPaper(data)
  }

  const handleBuyWithCoins = (data) => {
    purchaseAcademicPaperByCoinMutation.mutate({ body: { paper_id: data.paper_id } })
  }

  const handleBuyWithPayment = () => {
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
        <div className="flex items-center gap-2">{cell.getValue() ? (Number(cell.getValue()) / 60).toFixed(2) : "N/A"} Min</div>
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
      header: <div className="flex items-center gap-2"><Wallet size={18} />Price</div>,
      accessorKey: "price",
      cell: ({ cell }) => (
        <div className="flex items-center gap-2">{cell.getValue()}</div>
      ),
      filterFn: (row, id, value) => value.includes(row.getValue(id)),
    },
    {
      header: <div className="flex items-center gap-2"><Trophy size={18} />Plan</div>,
      accessorKey: "is_academic_paper_purchased",
      cell: ({ cell }) => (
        (!cell?.getValue()) ? (
          <Chip className='gap-1 p-2' variant='light' color='orange' radius='pill' border='none'><Lock size={18} /></Chip>
        ) : (
          <Chip className='gap-1 p-2' variant='light' color='blue' radius='pill' border='none'><LockOpen size={18} /></Chip>
        )
      ),
      filterFn: (row, id, value) => value.includes(row.getValue(id)),
    },
    {
      id: "actions",
      header: <div className="flex items-center gap-2"><Sparkles size={18} />Actions</div>,
      cell: ({ cell, row }) => (
        <div className='flex '>
          {cell.row.original.paper_image_path && <Tooltip content="Download Paper">
            <DownloadButton size='icon' type='button' variant="ghost" className="rounded-full text-green-500 dark:text-green-700 hover:bg-green-500/20 dark:hover:bg-green-700/20 hover:text-green-600 dark:hover:text-green-600" fileUrl={cell.row.original.paper_image_path}>
              <Download scale={18} />
            </DownloadButton>
          </Tooltip>}
          <Tooltip content="Bookmark Paper">
            <Button size='icon' type='button' variant="ghost" className="rounded-full text-blue-500 dark:text-blue-700 hover:bg-blue-500/20 dark:hover:bg-blue-700/20 hover:text-blue-600 dark:hover:text-blue-600" onClick={() => handleBookmark(cell.row.original.is_bookmarked, cell.row.original)}>
              <BookmarkIcon scale={18} className={cn("h-4 w-4", cell.row.original.is_bookmarked && "fill-current")} />
            </Button>
          </Tooltip>
          {(() => {
            const isLocked = Boolean(cell.row.original.is_premium && !cell.row.original.is_academic_paper_purchased && Number(cell.row.original.price) > 0 && user?.user_type !== "admin");
            const canBuy = !cell.row.original.is_academic_paper_purchased && Number(cell.row.original.price) > 0 && user?.user_type !== "admin";
            return (
              <>
                <Tooltip content={isLocked ? "Premium is Required" : "Practice Paper"}>
                  <Button size='icon' type='button' variant="ghost" className="rounded-full text-purple-500 dark:text-purple-700 hover:bg-purple-500/20 dark:hover:bg-purple-700/20 hover:text-purple-600 dark:hover:text-purple-600" onClick={() => router.push(`${pathname}/${cell.row.original.paper_id}`)} disabled={isLocked}>
                    <NotebookPen scale={18} />
                  </Button>
                </Tooltip>
                {canBuy && <Tooltip content="Buy Paper">
                  <Button size='icon' type='button' variant="ghost" className="rounded-full text-green-500 dark:text-green-700 hover:bg-green-500/20 dark:hover:bg-green-700/20 hover:text-green-600 dark:hover:text-green-600" onClick={() => handleBuyPaper({...cell.row.original, coin_cost: cell.row.original.price ? convertPriceToCoins(cell.row.original.price) : 0})}>
                    <ShoppingCart scale={18} />
                  </Button>
                </Tooltip>}
                {/* Sharing is allowed even for a paper this user hasn't unlocked — the
                    link only ever opens a redacted preview. */}
                <ShareButton
                  resourceType={SHARE_RESOURCE_TYPES.PAPER}
                  resourceId={cell.row.original.paper_id}
                  title={cell.row.original.paper_title}
                  subtitle={cell.row.original.paper_group_title}
                  isLocked={isLocked}
                  tooltip="Share Paper"
                />
              </>
            );
          })()}
        </div>
      ),
      enableSorting: false
    },
  ], [user]);

  const tableInstance = useReactTable({
    columns,
    data: activePapers?.sort((a, b) => b?.is_academic_paper_purchased - a?.is_academic_paper_purchased) || [],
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
    <main className="">
      <PurchaseModal
        isOpen={purchaseModalOpen}
        onClose={() => setPurchaseModalOpen(false)}
        academicPaper={academicPaper}
        userCoins={user?.coins}
        isLoading={purchaseAcademicPaperByCoinMutation.isPending}
        onBuyWithCoins={handleBuyWithCoins}
        onBuyWithPayment={handleBuyWithPayment}
      />
      <div className="bg-blue-tertiary w-full">
        <div className="min-h-96 w-full max-w-7xl mx-auto flex md:flex-row flex-col items-center justify-between p-4">
          <div className="flex-1 w-full h-full flex items-center justify-center">
            <Image src={paperGroup?.paper_group_image_path || `/assets/images/papers/paper-group.png`} alt="paper group image" width={400} height={400} className="object-contain h-full w-4/5" />
          </div>
          <div className="flex-1 flex gap-2 flex-col">
            {paperGroupLoading ? <div className="flex justify-center items-center"><Loader className="animate-spin" /></div> :
              <>
                <h1 className="text-4xl font-bold text-center uppercase text-blue-secondary dark:text-white">{paperGroup?.paper_group_title}</h1>
                <p className="text-lg text-center text-muted-foreground">{paperGroup?.paper_group_description}</p>
                <div className="flex justify-center pt-2">
                  <ShareButton
                    display="button"
                    resourceType={SHARE_RESOURCE_TYPES.PAPER_GROUP}
                    resourceId={groupId}
                    title={paperGroup?.paper_group_title}
                    subtitle={paperGroup?.paper_category_title}
                    label="Share this pack"
                    variant="primary-outline"
                  />
                </div>
              </>}
          </div>
        </div>
      </div>
      {(activePapersLoading || schoolsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> : <div className='space-y-4 w-full max-w-[96dvw] md:max-w-[98dvw] xl:max-w-7xl mx-auto md:p-10 p-5 overflow-x-auto '>
        <div className="px-2 overflow-x-auto">
          <PaperTableToolbar table={tableInstance} columnsMapping={columnsMapping} originalData={activePapers} schoolOptions={schoolOptions} />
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
      </div>}
    </main>
  );
}

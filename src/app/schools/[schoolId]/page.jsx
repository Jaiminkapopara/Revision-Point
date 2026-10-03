"use client"

import { getActiveSchools, getSchoolById, getSchoolExamsBySchoolId, getSchoolFaqsBySchoolId, getSchoolInterviewTipsBySchoolId } from '@/services/schools.services';
import { useMemo, useState } from 'react';
import CatLoader from '@/components/loaders/CatLoader';
import { toastError } from '@/utils/toast.utils';
import { useEffect } from 'react';
import { ArrowLeft, BookmarkIcon, BookOpen, Building, Calendar, CalendarDays, ChevronDown, ChevronUp, Clock, Download, Globe, HelpCircle, Lightbulb, Mail, MapPin, Medal, NotebookPen, Phone, School, ScrollText, Search, Sparkles, Star, Timer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import SchoolCard from './components/SchoolCard';
import { QUERY_KEYS } from '@/app/admin/schools/utils/constants';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getFreeActiveAcademicPapersBySchoolId } from '@/services/academicPapers.services';
import DownloadButton from '@/components/common/DownloadButton';
import { Tooltip } from '@/components/ui/tremor/tremor-tooltip';
import { flexRender, getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { DataTablePagination } from '@/components/ui/table-pagination';
import { Chip } from '@/components/ui/chip';

const Schools = () => {

  const { schoolId } = useParams();
  const router = useRouter();

  const { data: school, isLoading: schoolLoading, error: schoolError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOL_BY_ID(schoolId),
    queryFn: () => getSchoolById({ schoolId: schoolId }),
    select: (data) => data?.data?.result || [],
  })

  const { data: exams, isLoading: examsLoading, error: examsError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOL_EXAMS_BY_SCHOOL_ID(schoolId),
    queryFn: () => getSchoolExamsBySchoolId({ schoolId: schoolId }),
    select: (data) => data?.data?.result || [],
  })

  const { data: tips, isLoading: tipsLoading, error: tipsError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOL_TIPS_BY_SCHOOL_ID(schoolId),
    queryFn: () => getSchoolInterviewTipsBySchoolId({ schoolId: schoolId }),
    select: (data) => data?.data?.result || [],
  })

  const { data: faqs, isLoading: faqsLoading, error: faqsError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOL_FAQS_BY_SCHOOL_ID(schoolId),
    queryFn: () => getSchoolFaqsBySchoolId({ schoolId: schoolId }),
    select: (data) => data?.data?.result || [],
  })

  const { data: academicPapers, isLoading: academicPapersLoading, error: academicPapersError } = useQuery({
    queryKey: QUERY_KEYS.SCHOOL_ACADEMIC_PAPERS_BY_SCHOOL_ID(schoolId),
    queryFn: () => getFreeActiveAcademicPapersBySchoolId({ schoolId: schoolId }),
    select: (data) => data?.data?.result || [],
  })

  console.log("academicPapers", academicPapers)

  useEffect(() => {
    if (schoolError) {
      toastError(`Error while fetching school`, schoolError);
    }
    if (examsError) {
      toastError('Error while fetching exams', examsError)
    }
    if (tipsError) {
      toastError('Error while fetching interview tips', tipsError)
    }
    if (faqsError) {
      toastError('Error while fetching FAQs', faqsError)
    }
    if (academicPapersError) {
      toastError('Error while fetching academic papers', academicPapersError)
    }
  }, [schoolError, examsError, tipsError, faqsError, academicPapersError])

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
      header: <div className="flex items-center gap-2"><School size={18} />School</div>,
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
      id: "actions",
      header: <div className="flex items-center gap-2"><Sparkles size={18} />Actions</div>,
      cell: ({ cell, row }) => (
        <div className='flex '>
          <Tooltip content={(cell.row.original.is_premium) ? "Premium is Required" : "Practice Paper"}>
            <Button size='icon' type='button' variant="ghost" className="rounded-full text-purple-500 dark:text-purple-700 hover:bg-purple-500/20 dark:hover:bg-purple-700/20 hover:text-purple-600 dark:hover:text-purple-600" onClick={() => router.push(`/papers/${cell.row.original.paper_category_id}/${cell.row.original.paper_group_id}/${cell.row.original.paper_id}`)} disabled={cell.row.original.is_premium}>
              <NotebookPen scale={18} />
            </Button>
          </Tooltip>
        </div>
      ),
      enableSorting: false
    },
  ], []);

  const tableInstance = useReactTable({
    columns,
    data: academicPapers || [],
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    autoResetPageIndex: false,
    autoResetExpanded: false,
  });

  const handleBackClick = () => {
    router.push("/schools")
  }

  if (schoolLoading || examsLoading || tipsLoading || faqsLoading || academicPapersLoading) {
    return <div className="flex justify-center items-center"><CatLoader /></div>
  }

  return (
    <main>
      <div className="flex flex-col items-center justify-between gap-8 lg:gap-4 w-full max-w-7xl mx-auto lg:p-10 p-4 !pt-0">
        <div className="w-full">
          {/* Header */}
          <div className="border-b sticky top-0 z-10 bg-background/80">
            <div className="max-w-7xl mx-auto px-4 py-2">
              <Button variant="ghost" onClick={handleBackClick} className="mb-2">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Schools
              </Button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-8">
            {/* School Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="size-24 sm:size-28 shrink-0 bg-white rounded-2xl shadow-lg p-2.5 flex items-center justify-center overflow-hidden border border-white/30">
                  {school.logo_url ? (
                    <img
                      src={school.logo_url}
                      alt={school.school_name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-blue-600 bg-blue-50 rounded-xl select-none">
                      {school.school_name
                        ?.split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h1 className="text-4xl font-bold">{school.school_name}</h1>
                  </div>
                  <p className="text-xl text-blue-100 mb-6">{school.school_description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      <span>{school.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      <span>Est. {school.year_of_establishment}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      <a href={school.website_url} className="hover:underline">
                        Visit Website
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="bg-muted/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-blue-600" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span>{school.contact_number}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span>{school.contact_email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-gray-500" />
                    <a href={school.website_url} className="text-blue-600 hover:underline">
                      {school.website_url}
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-muted/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-green-600" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Established</span>
                    <span className="font-semibold">{school.year_of_establishment}</span>
                  </div>
                  {/* <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      {school.status}
                    </Badge>
                  </div> */}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span className="font-semibold">{school.location}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Exams Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-blue-700 dark:text-blue-400 border-blue-500 bg-blue-400/25 dark:bg-blue-400/15 hover:bg-blue-400/35 dark:hover:bg-blue-400/20 p-2 rounded-lg">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-blue-primary">Examinations</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exams.map((exam, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{exam.exam_name}</CardTitle>
                        <Badge variant="secondary">{exam.board_name}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 text-orange-500" />
                          <span>{new Date(exam.exam_date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 text-sm">Syllabus:</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{exam.syllabus}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Interview Tips Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-yellow-700 dark:text-yellow-400 border-yellow-500 bg-yellow-400/25 dark:bg-yellow-400/15 hover:bg-yellow-400/35 dark:hover:bg-yellow-400/20 p-2 rounded-lg">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-blue-primary">Interview Tips</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tips.map((tip, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow bg-muted/20">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start gap-2">
                        <Star className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        {tip.tip_title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{tip.tip_content}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-orange-700 dark:text-orange-400 border-orange-500 bg-orange-400/25 dark:bg-orange-400/15 hover:bg-orange-400/35 dark:hover:bg-orange-400/20 p-2 rounded-lg">
                  <ScrollText className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-blue-primary">Previous Year Papers</h2>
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

            {/* FAQs Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="text-purple-700 dark:text-purple-400 border-purple-500 bg-purple-400/25 dark:bg-purple-400/15 hover:bg-purple-400/35 dark:hover:bg-purple-400/20 p-2 rounded-lg">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-blue-primary">Frequently Asked Questions</h2>
              </div>
              <Card>
                <CardContent className="p-6">
                  <Accordion type="single" collapsible className="space-y-2">
                    {faqs.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`item-${index}`}
                        className="border rounded-md last:border-b bg-muted/20"
                      >
                        <AccordionTrigger className="text-left hover:no-underline font-semibold px-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground p-4 leading-relaxed ">{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}

export default Schools

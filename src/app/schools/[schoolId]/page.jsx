"use client"

import { getActiveSchools, getSchoolById, getSchoolExamsBySchoolId, getSchoolFaqsBySchoolId, getSchoolInterviewTipsBySchoolId } from '@/services/schools.services';
import { useState } from 'react';
import CatLoader from '@/components/loaders/CatLoader';
import { toastError } from '@/utils/toast.utils';
import { useEffect } from 'react';
import { ArrowLeft, BookOpen, Building, Calendar, Clock, Globe, HelpCircle, Lightbulb, Mail, MapPin, Phone, Search, Star } from 'lucide-react';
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
  }, [schoolError, examsError, tipsError, faqsError])

  const handleBackClick = () => {
    router.push("/schools")
  }

  if (schoolLoading || examsLoading || tipsLoading || faqsLoading) {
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
                <div className="bg-white p-4 rounded-xl">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={school.logo_url || "/placeholder.svg"} alt={school.school_name} />
                    <AvatarFallback className="text-2xl font-bold bg-blue-500 text-white">
                      {school.school_name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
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

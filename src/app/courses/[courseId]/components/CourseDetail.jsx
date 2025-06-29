"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Calendar, Clock, Star, Phone, Mail, MessageCircle, Users, BookOpen, Play, ChevronDown, Target, Zap, Shield, Globe, Timer, MapPin, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import DownloadButton from "@/components/common/DownloadButton"
import StatCard from "./StatCard"
import ScheduleCard from "./ScheduleCard"
import IncludedCard from "./IncludedCard"
import SubjectCard from "./SubjectCard"
import RequirementCard from "./RequirementCard"
import AgeGroupCard from "./AgeGroupCard"
import TestimonialCard from "./TestimonialCard"
import TagCard from "./TagCard"

const CourseDetail = ({ course }) => {

    const containerRef = useRef(null)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    })

    const heroY = useTransform(scrollYProgress, [0, 1], [0, -100])
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

    const priceValue = Number.parseInt(course.price.replace("£", ""))
    const originalPriceValue = course.originalPrice ? Number.parseInt(course.originalPrice.replace("£", "")) : null
    const discount = originalPriceValue ? Math.round(((originalPriceValue - priceValue) / originalPriceValue) * 100) : 0

    const sectionVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    }

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    }

    return (
        <div ref={containerRef} className="min-h-screen">
            {/* Hero Section with Parallax */}
            <motion.section style={{ y: heroY, opacity: heroOpacity }} className="relative h-[70vh] overflow-hidden rounded-xl">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <Image
                        src={course.coverImage}
                        alt={course.title}
                        fill
                        className="object-cover"
                        unoptimized
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                {/* Hero Content */}
                <div className="relative container mx-auto px-4 lg:px-10 h-full flex items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="max-w-3xl text-white"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-blue-primary">{course.title}</h1>

                        {/* Price & Urgency */}
                        <div className="flex items-center gap-6 mb-8">
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-bold text-green-500">{course.price}</span>
                                {course.originalPrice && (
                                    <>
                                        <span className="text-xl text-white/60 line-through">{course.originalPrice}</span>
                                        {discount > 0 && <Badge className="bg-green-500/90 text-white border-0">{discount}% OFF</Badge>}
                                    </>
                                )}
                            </div>
                            {course.urgencyNote && (
                                <Badge
                                    variant="destructive"
                                    className="bg-red-500/90 backdrop-blur-md border-0 shadow-sm animate-pulse"
                                >
                                    <Zap className="w-4 h-4 mr-2" />
                                    {course.urgencyNote}
                                </Badge>
                            )}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-md px-8 py-4 text-lg"
                                >
                                    <Play className="w-5 h-5 mr-2" />
                                    Enroll Now
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                        className="flex flex-col items-center gap-2"
                    >
                        <span className="text-sm opacity-80">Scroll to explore</span>
                        <ChevronDown className="w-6 h-6" />
                    </motion.div>
                </motion.div>
            </motion.section>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Quick Stats */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { icon: Clock, label: "Duration", value: course.courseDuration },
                                    { icon: Globe, label: "Mode", value: course.modeOfClass },
                                ].map((stat, index) => (
                                    <StatCard key={index} stat={stat} />
                                ))}
                            </div>
                        </motion.div>

                        {/* Course Schedule */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="backdrop-blur-sm border shadow-md">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-2xl">
                                        <div className="text-yellow-700 dark:text-yellow-400 border-yellow-500 bg-yellow-400/25 dark:bg-yellow-400/15 hover:bg-yellow-400/35 dark:hover:bg-yellow-400/20 p-2 rounded-lg">
                                            <Calendar className="w-6 h-6 text-yellow-600" />
                                        </div>
                                        Class Schedule & Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-6">
                                            <div className="flex items-center gap-4 p-4 bg-blue-tertiary rounded-xl">
                                                <Calendar className="w-6 h-6 text-blue-600" />
                                                <div>
                                                    <p className="font-semibold">Start Date</p>
                                                    <p className="text-muted-foreground">{new Date(course.startDate).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 p-4 bg-blue-tertiary rounded-xl">
                                                <Timer className="w-6 h-6 text-purple-600" />
                                                <div>
                                                    <p className="font-semibold">Duration</p>
                                                    <p className="text-muted-foreground">{course.courseDuration}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 p-4 bg-blue-tertiary rounded-xl">
                                                <MapPin className="w-6 h-6 text-green-600" />
                                                <div>
                                                    <p className="font-semibold">Mode</p>
                                                    <p className="text-muted-foreground">{course.modeOfClass}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="font-semibold text-lg">Weekly Schedule</h4>
                                            {course.classTime.map((time, index) => (
                                                <ScheduleCard key={index} time={time} />
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* What's Included */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="backdrop-blur-sm border shadow-md">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-2xl">
                                        <div className="text-green-700 dark:text-green-400 border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 p-2 rounded-lg">
                                            <Shield className="w-6 h-6 text-green-600" />
                                        </div>
                                        What's Included in This Course
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8">
                                    <motion.div
                                        variants={staggerContainer}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                    >
                                        {course.whatsIncluded.map((item, index) => (
                                            <IncludedCard key={index} item={item} sectionVariants={sectionVariants} />
                                        ))}
                                    </motion.div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Curriculum */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="backdrop-blur-sm border shadow-md">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-2xl">
                                        <div className="text-pink-700 dark:text-pink-400 border-pink-500 bg-pink-400/25 dark:bg-pink-400/15 hover:bg-pink-400/35 dark:hover:bg-pink-400/20 p-2 rounded-lg">
                                            <BookOpen className="w-6 h-6 text-pink-600" />
                                        </div>
                                        Course Curriculum
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                                        {course.subjectsCovered.map((subject, index) => (
                                            <SubjectCard key={index} subject={subject} />
                                        ))}
                                    </div>
                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                        <DownloadButton className="w-full" variant="primary" fileUrl={course.courseSyllabus} fileName={"Course Curriculum"}>
                                            Download Complete Syllabus
                                            <ExternalLink className="w-4 h-4 ml-2" />
                                        </DownloadButton>
                                    </motion.div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Requirements & Age Group */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <Card className="backdrop-blur-sm border shadow-md">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3">
                                            <div className="text-orange-700 dark:text-orange-400 border-orange-500 bg-orange-400/25 dark:bg-orange-400/15 hover:bg-orange-400/35 dark:hover:bg-orange-400/20 p-2 rounded-lg">
                                                <Target className="w-6 h-6 text-orange-600" />
                                            </div>
                                            Entry Requirements
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-6">
                                        <ul className="space-y-4">
                                            {course.entryRequirements.map((req, index) => (
                                                <RequirementCard key={index} requirement={req} />
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="backdrop-blur-sm border shadow-md">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3">
                                            <div className="text-purple-700 dark:text-purple-400 border-purple-500 bg-purple-400/25 dark:bg-purple-400/15 hover:bg-purple-400/35 dark:hover:bg-purple-400/20 p-2 rounded-lg">
                                                <Users className="w-6 h-6 text-purple-600" />
                                            </div>
                                            Target Age Group
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-6">
                                        <div className="space-y-4">
                                            {course.targetAgeGroup.map((age, index) => (
                                                <AgeGroupCard key={index} age={age} />
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </motion.div>

                        {/* Parent Reviews */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="backdrop-blur-sm border shadow-md">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-2xl">
                                        <div className="text-red-700 dark:text-red-400 border-red-500 bg-red-400/25 dark:bg-red-400/15 hover:bg-red-400/35 dark:hover:bg-red-400/20 p-2 rounded-lg">
                                            <Star className="w-6 h-6 text-red-600" />
                                        </div>
                                        Parent Reviews & Testimonials
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {course.parentReviews.map((review, index) => (
                                            <TestimonialCard key={index} review={review} />
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* FAQ Section */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="backdrop-blur-sm border shadow-md">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-2xl">
                                        <div className="text-blue-700 dark:text-blue-400 border-blue-500 bg-blue-400/25 dark:bg-blue-400/15 hover:bg-blue-400/35 dark:hover:bg-blue-400/20 p-2 rounded-lg">
                                            <MessageCircle className="w-6 h-6 text-blue-600" />
                                        </div>
                                        Frequently Asked Questions
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8">
                                    <Accordion type="single" collapsible className="w-full space-y-4">
                                        {course.faqs.map((faq, index) => (
                                            <AccordionItem
                                                key={index}
                                                value={`item-${index}`}
                                                className="border rounded-xl px-6 last:border-b"
                                            >
                                                <AccordionTrigger className="text-left py-6 text-lg font-semibold">
                                                    {faq.question}
                                                </AccordionTrigger>
                                                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                                                    {faq.answer}
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Sticky Booking Card */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="bg-blue-tertiary border-0 sticky top-6 backdrop-blur-xl shadow-md">
                                <CardContent className="p-8 space-y-6">
                                    <div className="text-center">
                                        <div className="flex items-center justify-between gap-3 mb-3">
                                            <span className="text-2xl font-bold text-green-500">{course.price}</span>
                                            {course.originalPrice && (
                                                <span className="text-md text-gray-400 line-through">{course.originalPrice}</span>
                                            )}
                                        </div>
                                        {discount > 0 && (
                                            <Badge className="bg-green-500 text-white px-4 py-2 text-lg">Save {discount}%</Badge>
                                        )}
                                    </div>

                                    <div className="space-y-4">
                                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                            <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 text-lg shadow-sm hover:shadow-md transition-all duration-300">
                                                <Play className="w-5 h-5 mr-2" />
                                                Enroll Now
                                            </Button>
                                        </motion.div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-4 text-sm">
                                        <div className="flex items-center gap-3 text-muted-foreground">
                                            <Calendar className="w-5 h-5 text-blue-600" />
                                            <span>Starts {new Date(course.startDate).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Contact Information */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="backdrop-blur-sm shadow-md">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-xl">
                                        <div className="text-violet-700 dark:text-violet-400 border-violet-500 bg-violet-400/25 dark:bg-violet-400/15 hover:bg-violet-400/35 dark:hover:bg-violet-400/20 p-2 rounded-lg">
                                            <Phone className="w-6 h-6 text-violet-600" />
                                        </div>
                                        Contact Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <motion.div
                                        whileHover={{ scale: 1.02, x: 5 }}
                                        className="flex items-center gap-4 p-4 border border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="p-3 bg-green-500/70 rounded-full">
                                            <MessageCircle className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">WhatsApp</p>
                                            <p className="text-muted-foreground">{course.contactOptions.whatsapp}</p>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        whileHover={{ scale: 1.02, x: 5 }}
                                        className="flex items-center gap-4 p-4 border-blue-500 bg-blue-400/25 dark:bg-blue-400/15 hover:bg-blue-400/35 dark:hover:bg-blue-400/20 rounded-xl border hover:shadow-md transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="p-3 bg-blue-500/70 rounded-full">
                                            <Mail className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Email</p>
                                            <p className="text-muted-foreground">{course.contactOptions.email}</p>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        whileHover={{ scale: 1.02, x: 5 }}
                                        className="flex items-center gap-4 p-4 border-purple-500 bg-purple-400/25 dark:bg-purple-400/15 hover:bg-purple-400/35 dark:hover:bg-purple-400/20 rounded-xl border hover:shadow-md transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="p-3 bg-purple-500/70 rounded-full">
                                            <Phone className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Phone</p>
                                            <p className="text-muted-foreground">{course.contactOptions.phone}</p>
                                        </div>
                                    </motion.div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Course Tags */}
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                            <Card className="bg-blue-tertiary backdrop-blur-sm border-0 shadow-md">
                                <CardHeader>
                                    <CardTitle className="text-xl">Course Tags</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="flex flex-wrap gap-3">
                                        {course.tags.map((tag, index) => (
                                            <TagCard key={index} tag={tag} />
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky CTA */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-200/50 p-4 lg:hidden shadow-2xl"
            >
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-green-600">{course.price}</span>
                            {course.originalPrice && (
                                <span className="text-sm text-gray-400 line-through">{course.originalPrice}</span>
                            )}
                        </div>
                        {course.urgencyNote && <p className="text-xs text-red-600 font-medium">{course.urgencyNote}</p>}
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 shadow-sm">
                            Enroll Now
                        </Button>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    )
}

export default CourseDetail
"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, MapPin, Users, Star, Heart, Share2, TrendingUp, Award, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const CourseCard = ({ course, index }) => {

    const [isLiked, setIsLiked] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const enrollmentPercentage = (course.studentsEnrolled / course.maxStudents) * 100
    const priceValue = Number.parseInt(course.price.replace("$", ""))
    const originalPriceValue = course.originalPrice ? Number.parseInt(course.originalPrice.replace("$", "")) : null
    const discount = originalPriceValue ? Math.round(((originalPriceValue - priceValue) / originalPriceValue) * 100) : 0

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group"
        >
            <Card className="overflow-hidden h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 relative border py-0">

                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden">
                    <motion.div animate={{ scale: isHovered ? 1.1 : 1 }} transition={{ duration: 0.6 }} className="w-full h-full">
                        <Image
                            src={course.coverImage || "/placeholder.svg"}
                            alt={course.title}
                            fill
                            className="object-cover"
                            loading="lazy"
                            unoptimized
                        />
                    </motion.div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    {/* Urgency Note */}
                    {course.urgencyNote && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="absolute bottom-4 left-4"
                        >
                            <Badge variant="destructive" className="bg-red-500/90 backdrop-blur-sm border-0 shadow-lg">
                                <Zap className="w-3 h-3 mr-1" />
                                {course.urgencyNote}
                            </Badge>
                        </motion.div>
                    )}
                </div>

                <CardContent className="p-6 space-y-4">

                    {/* Title */}
                    <h3 className="text-2xl font-bold line-clamp-2 text-blue-primary transition-colors">
                        {course.title}
                    </h3>

                    {/* Course Info */}
                    <div className="grid grid-cols-2 gap-3 text-sm ">
                        <div className="flex items-center gap-2">
                            <div className="text-orange-700 dark:text-orange-400 border-orange-500 bg-orange-400/25 dark:bg-orange-400/15 hover:bg-orange-400/35 dark:hover:bg-orange-400/20 p-2 rounded-full">
                                <Calendar className="w-4 h-4" />
                            </div>
                            <span>{new Date(course.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="text-green-700 dark:text-green-400 border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 p-2 rounded-full">
                                <Clock className="w-4 h-4" />
                            </div>
                            <span>{course.courseDuration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="text-indigo-700 dark:text-indigo-400 border-indigo-500 bg-indigo-400/25 dark:bg-indigo-400/15 hover:bg-indigo-400/35 dark:hover:bg-indigo-400/20 p-2 rounded-full">
                                <MapPin className="w-4 h-4" />
                            </div>
                            <span>{course.modeOfClass}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="text-pink-700 dark:text-pink-400 border-pink-500 bg-pink-400/25 dark:bg-pink-400/15 hover:bg-pink-400/35 dark:hover:bg-pink-400/20 p-2 rounded-full">
                                <Users className="w-4 h-4" />
                            </div>
                            <span>
                                {course.targetAgeGroup.join(", ")}
                            </span>
                        </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl font-bold text-green-600">{course.price}</span>
                                {course.originalPrice && (
                                    <span className="text-sm text-muted-foreground line-through">{course.originalPrice}</span>
                                )}
                            </div>
                            <div className="flex items-center gap-1 text-xs ">
                                <TrendingUp className="w-3 h-3" />
                                <span>Popular choice</span>
                            </div>
                        </div>

                        <Link href={`/courses/${course.course_id}`}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="gradient">
                                    View Details
                                </Button>
                            </motion.div>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default CourseCard
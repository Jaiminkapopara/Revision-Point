import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, ChevronRight, Globe, MapPin } from 'lucide-react'
import Link from 'next/link'
import React, { useState } from 'react'

const SchoolCard = ({ school, onSchoolClick }) => {
    const [imgError, setImgError] = useState(false);

    return (
        <Card
            className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 py-0 shadow-lg overflow-hidden"
            onClick={() => onSchoolClick(school)}
        >
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                <div className="flex items-center gap-4 mb-4">
                    <div className="size-16 sm:size-20 shrink-0 bg-white rounded-xl shadow-md p-2 flex items-center justify-center overflow-hidden border border-white/20">
                        {school.logo_url && !imgError ? (
                            <img
                                src={school.logo_url}
                                alt={school.school_name}
                                className="w-full h-full object-contain"
                                onError={() => setImgError(true)}
                                loading="lazy"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center font-bold text-blue-600 bg-blue-50 rounded-lg text-lg select-none">
                                {school.school_name
                                    ?.split(" ")
                                    .map((word) => word[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase()}
                            </div>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold mb-1 leading-snug line-clamp-2">{school.school_name}</h3>
                        <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30 capitalize">{school.status}</Badge>
                    </div>
                    <ChevronRight className="h-6 w-6 shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>

            <CardContent className="p-6">
                <p className="mb-4 line-clamp-2 leading-relaxed">{school.school_description}</p>

                <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className='text-orange-700 dark:text-orange-400 border-orange-500 bg-orange-400/25 dark:bg-orange-400/15 hover:bg-orange-400/35 dark:hover:bg-orange-400/20 p-2 rounded-full'>
                            <MapPin className="h-4 w-4" />
                        </div>
                        <span>{school.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className='text-green-700 dark:text-green-400 border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 p-2 rounded-full'>
                            <Calendar className="h-4 w-4" />
                        </div>
                        <span>Established {school.year_of_establishment}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className='text-blue-700 dark:text-blue-400 border-blue-500 bg-blue-400/25 dark:bg-blue-400/15 hover:bg-blue-400/35 dark:hover:bg-blue-400/20 p-2 rounded-full'>
                            <Globe className="h-4 w-4" />
                        </div>
                        <Link href={school.website_url || "#"} target="_blank" className="text-blue-500 hover:underline">{school.website_url || "No website"}</Link>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t">
                    <Button variant="primary" className="w-full">
                        View Details
                        <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default SchoolCard
"use client"

import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import { useEffect, useMemo, useState } from 'react'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { FileText, Users } from 'lucide-react'

const page = () => {

    return (
        <TabsContent value="dashboard" className="w-full">
            <div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="py-0 bg-muted/20">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="bg-blue-tertiary p-3 rounded-lg">
                                <FileText className="h-6 w-6 text-blue-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">957</p>
                                <p className="text-sm opacity-90">Enrolled Exam Papers</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="py-0 bg-muted/20">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="bg-blue-tertiary p-3 rounded-lg">
                                <FileText className="h-6 w-6 text-blue-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">957</p>
                                <p className="text-sm opacity-90">Enrolled Exam Papers</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="py-0 bg-muted/20">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="bg-blue-tertiary p-3 rounded-lg">
                                <FileText className="h-6 w-6 text-blue-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">957</p>
                                <p className="text-sm opacity-90">Enrolled Exam Papers</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="py-0 bg-muted/20">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="bg-blue-tertiary p-3 rounded-lg">
                                <FileText className="h-6 w-6 text-blue-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">957</p>
                                <p className="text-sm opacity-90">Enrolled Exam Papers</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </TabsContent>
    )
}

export default page

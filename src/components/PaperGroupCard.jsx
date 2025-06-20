import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { ArrowRight, BookOpen, Users } from 'lucide-react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { motion } from 'framer-motion'
import { AGE_GROUP_OPTIONS, PAPER_TYPE_OPTIONS, PAPER_TYPES_OBJECT } from '@/utils/constants/common-constants'
import { Chip } from './ui/chip'

const PaperGroupCard = ({ paperCategory, onVisit }) => {

    const handleVisit = () => {
        onVisit?.(paperCategory)
    }

    const getPaperTypeColor = (type) => {
        switch (type.toLowerCase()) {
            case "mock":
                return "green"
            case "assessment":
                return "pink"
            default:
                return "red"
        }
    }

    const formatAgeGroup = (ageGroup) => {
        const option = AGE_GROUP_OPTIONS.find(age => age.value === ageGroup)
        return option ? option.label : "N/A"
    }

    const formatPaperType = (paperType) => {
        const option = PAPER_TYPE_OPTIONS.find(type => type.value === paperType)
        return option ? option.label : "N/A"
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ y: -4 }}
            className="h-full"
        >
            <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 border-0 shadow-md bg-blue-tertiary">
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                            <CardTitle className="text-xl font-bold text-blue-primary transition-colors duration-200 line-clamp-2">
                                {paperCategory.paper_category_title}
                            </CardTitle>
                            <CardDescription className="mt-2 text-muted-foreground line-clamp-2">
                                {paperCategory.paper_category_description}
                            </CardDescription>
                        </div>
                        <motion.div whileHover={{ rotate: 15 }} transition={{ type: "spring", stiffness: 300 }} className='group-hover:rotate-15 transition-rotate duration-200'>
                            <BookOpen className="h-6 w-6 text-blue-500 flex-shrink-0" />
                        </motion.div>
                    </div>
                </CardHeader>

                <CardContent className="flex-1 pb-2">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <Chip className="gap-1" variant="light" color={getPaperTypeColor(paperCategory.paper_type)} radius="md" size="sm" border="none">
                            <BookOpen className="h-3 w-3 mr-1" />
                            {formatPaperType(paperCategory.paper_type)}
                        </Chip>
                        <Chip className="gap-1" variant="light" color="orange" radius="md" size="sm" border="none">
                            <Users className="h-3 w-3 mr-1" />
                            {formatAgeGroup(paperCategory.age_group)}
                        </Chip>
                    </div>
                </CardContent>

                <CardFooter className="pt-0">
                    <Button
                        onClick={handleVisit}
                        className="rounded-full py-6 flex-1 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-900 dark:hover:bg-blue-800"
                        size="lg"
                    >
                        <span className="mr-2">Start Practice</span>
                        <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{
                                duration: 1.5,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                            }}
                        >
                            <ArrowRight className="h-4 w-4" />
                        </motion.div>
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    )
}

export default PaperGroupCard
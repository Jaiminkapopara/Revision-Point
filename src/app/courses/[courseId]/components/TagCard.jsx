import React from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

const TagCard = ({ tag, index }) => {
    return (
        <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1, y: -2 }}
        >
            <Badge
                variant="secondary"
                className="bg-blue-primary border-0 px-4 py-2 text-white text-sm hover:shadow-md transition-all duration-300"
            >
                {tag}
            </Badge>
        </motion.div>
    )
}

export default TagCard
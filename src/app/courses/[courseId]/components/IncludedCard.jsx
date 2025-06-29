import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const IncludedCard = ({ item, index, sectionVariants }) => {
    return (
        <motion.div
            key={index}
            variants={sectionVariants}
            whileHover={{ scale: 1.02, x: 5 }}
            className="flex items-center gap-4 p-4 rounded-xl border hover:shadow-md transition-all duration-300"
        >
            <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
            <span className="font-medium">{item}</span>
        </motion.div>
    )
}

export default IncludedCard
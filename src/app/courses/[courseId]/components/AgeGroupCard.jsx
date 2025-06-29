import React from 'react'
import { motion } from 'framer-motion'

const AgeGroupCard = ({ age, index }) => {
    return (
        <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-lg border text-center"
        >
            <span className="font-semibold text-purple-800 dark:text-purple-600">{age}</span>
        </motion.div>
    )
}

export default AgeGroupCard
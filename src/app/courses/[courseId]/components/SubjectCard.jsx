"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

const SubjectCard = ({ subject, index }) => {
    return (
        <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-blue-tertiary p-4 rounded-xl text-center hover:shadow-sm transition-all duration-300"
        >
            <GraduationCap className="w-8 h-8 mx-auto mb-3 text-blue-600" />
            <span className="font-semibold">{subject}</span>
        </motion.div>
    )
}

export default SubjectCard
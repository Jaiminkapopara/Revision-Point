"use client"
import React from 'react'
import { motion } from 'framer-motion'

const RequirementCard = ({ requirement, index }) => {
    return (
        <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="border flex items-start gap-3 p-3 rounded-lg"
        >
            <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
            <span className="">{requirement}</span>
        </motion.li>
    )
}

export default RequirementCard
"use client"
import React from 'react'
import { motion } from 'framer-motion'

const StatCard = ({ stat, index }) => {
    return (
        <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            className="backdrop-blur-sm rounded-2xl p-6 text-center border shadow-sm hover:shadow-md transition-all duration-300"
        >
            <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="font-bold text-lg">{stat.value}</p>
        </motion.div>
    )
}

export default StatCard
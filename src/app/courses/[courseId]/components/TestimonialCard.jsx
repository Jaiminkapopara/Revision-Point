import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const TestimonialCard = ({ review, index }) => {

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
        ))
    }

    return (
        <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-blue-tertiary p-6 rounded-xl hover:shadow-sm transition-all duration-300"
        >
            <div className="flex items-center gap-4 mb-4">
                <div>
                    <p className="font-semibold">{review.name}</p>
                    <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                        <span className="text-sm text-gray-600 ml-2">({review.rating}/5)</span>
                    </div>
                </div>
            </div>
            <blockquote className="text-muted-foreground italic leading-relaxed">"{review.comment}"</blockquote>
        </motion.div>
    )
}

export default TestimonialCard
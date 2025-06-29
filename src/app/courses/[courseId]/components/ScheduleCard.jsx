import { Clock } from 'lucide-react'
import React from 'react'

const ScheduleCard = ({ time, index }) => {
    return (
        <div key={index} className="flex items-center gap-4 p-4 bg-blue-tertiary rounded-xl">
            <Clock className="w-5 h-5 text-orange-600" />
            <div>
                <p className="font-medium">{time.day}</p>
                <p className="text-muted-foreground">
                    {time.time} ({time.timezone})
                </p>
            </div>
        </div>
    )
}

export default ScheduleCard
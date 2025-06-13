"use client"

import QuizDetails from '@/components/QuizDetails'
import QuizInstruction from '@/components/QuizInstruction'
import QuizNotes from '@/components/QuizNotes'
import { Button } from '@/components/ui/luxe/button'
import { Rocket, Star } from 'lucide-react'
import React from 'react'

const QuizeStartPage = ({ quizData, onQuizStart }) => {
    return (
        <div className="flex flex-col gap-6">
            <QuizDetails quizData={quizData} />
            <QuizInstruction />
            <QuizNotes />
            <div className="flex justify-center items-center">
                <Button variant="shine" className="!bg-[linear-gradient(110deg,#0550FF,45%,#6f96f2,55%,#0550FF)] !text-white w-40  rounded-md flex items-center gap-2 cursor-pointer" onClick={() => onQuizStart(quizData)}><Rocket size={18} /> Start Quiz</Button>
            </div>
        </div>
    )
}

export default QuizeStartPage
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Clock, RotateCcw, XCircle } from "lucide-react";

const QuizNotes = () => {

    const notes = [
        {
            icon: XCircle,
            title: "Do Not Leave",
            description: "Leaving the quiz page will result in automatic submission"
        },
        {
            icon: RotateCcw,
            title: "No Refresh",
            description: "Refreshing the page will not able to give this quize ever"
        },
        {
            icon: Clock,
            title: "Time Tracking",
            description: "Each question has individual time tracking"
        },
        {
            icon: CheckCircle,
            title: "Submit Each Answer",
            description: "You must submit each question to proceed"
        }
    ]

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div variants={itemVariants}>
            <Card className="mb-6 border-l-4 border-l-red-500">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-500">
                        <AlertTriangle className="w-5 h-5" />
                        Important Guidelines
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                        {notes.map((note, index) => (
                            <div className="flex items-start gap-3">
                                <note.icon className="w-5 h-5 text-red-500 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-red-500 mb-1">{note.title}</h4>
                                    <p className="text-sm text-red-500">
                                        {note.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default QuizNotes

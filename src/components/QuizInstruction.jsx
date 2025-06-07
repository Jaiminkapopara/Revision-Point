import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, MousePointer, Trophy, ArrowRight } from "lucide-react";

const QuizInstruction = () => {
    const instructions = [
        {
            icon: MousePointer,
            title: "Answer Selection",
            description: "Click on your chosen answer and then click 'Submit' to confirm your selection for each question."
        },
        {
            icon: Clock,
            title: "Time Tracking",
            description: "Each question will track the time you spend on it. This data will be shown in your final results."
        },
        {
            icon: ArrowRight,
            title: "Question Navigation",
            description: "After submitting an answer, you'll automatically proceed to the next question. No going back!"
        },
        {
            icon: CheckCircle,
            title: "Submission Required",
            description: "You must submit each question individually to proceed."
        },
        {
            icon: Trophy,
            title: "Final Results",
            description: "At the end, you'll see your score, time spent per question, and detailed performance analysis."
        }
    ];

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-xl font-bold">Quiz Instructions</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {instructions.map((instruction, index) => (
                        <motion.div
                            key={index}
                            className="flex items-start gap-4 p-4 rounded-lg bg-blue-tertiary transition-all duration-300"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.01 }}
                        >
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                                    <instruction.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-foreground mb-1">
                                    {instruction.title}
                                </h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {instruction.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default QuizInstruction;

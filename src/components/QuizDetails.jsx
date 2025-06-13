import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, FileText } from "lucide-react";

const QuizDetails = ({ quizData }) => {

    return (
        <Card className="shadow-lg border-0 bg-blue-primary">
            <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-2xl font-bold text-white mb-2">
                            {quizData.paper_title}
                        </CardTitle>
                        <CardDescription className="text-base leading-relaxed text-white">
                            {quizData.paper_description}
                        </CardDescription>
                    </div>
                    <Badge variant="secondary" color="blue" className="capitalize text-white">
                        {quizData.difficulty_level}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <motion.div
                        className="flex items-center gap-3 p-3 rounded-lg bg-blue-secondary/40 shadow-sm"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <Clock className="w-6 h-6 text-yellow-500" />
                        <div>
                            <p className="text-sm text-white">Duration</p>
                            <p className="font-semibold text-yellow-500">{quizData.duration ? (Number(quizData.duration) / 60).toFixed(2) : "N/A"} Min</p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex items-center gap-3 p-3 rounded-lg bg-blue-secondary/40 shadow-sm"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <FileText className="w-6 h-6 text-green-500" />
                        <div>
                            <p className="text-sm text-white">Questions</p>
                            <p className="font-semibold text-green-500">{quizData.total_questions}</p>
                        </div>
                    </motion.div>
                </div>
            </CardContent>
        </Card>
    );
};

export default QuizDetails;

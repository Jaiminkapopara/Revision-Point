"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { BookmarkIcon, Brain, Clock, HelpCircle, Info, LightbulbIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Chip } from "./ui/chip"
import { ConfettiButton } from "./ui/magic-ui/confetti"

const QuestionCard = ({
    question,
    answer,
    questionLevel = null,
    hint = "No hint available",
    equation = "No equation available",
    timeLimit = 60, // Default 60 seconds
    isFreePaper = false,
    hasSubscription = false,
    initialBookmarked = false,
    showPremiumBadge = false,
    options = [],
    topics = [],
    questionFormat,
    questionImage,
    isPreview = false,
    data,
    onEditQuestion,
    onBack,
    topicOptions
}) => {

    const [activeTab, setActiveTab] = useState("question")
    const [timerRunning, setTimerRunning] = useState(false)
    const [timeRemaining, setTimeRemaining] = useState(data?.timeLimit)
    const [timerComplete, setTimerComplete] = useState(false)
    const [bookmarked, setBookmarked] = useState(data?.isBookmarked)
    const timerRef = useRef(null)
    const confettiRef = useRef(null)

    // Timer logic
    useEffect(() => {
        if (timerRunning && timeRemaining > 0) {
            timerRef.current = setTimeout(() => {
                setTimeRemaining((prev) => prev - 1)
            }, 1000)
        } else if (timeRemaining === 0 && timerRunning) {
            setTimerRunning(false)
            setTimerComplete(true)
            // Auto-switch to answer tab if allowed
            // if (isFreePaper || hasSubscription) {
            //     setActiveTab("answer")
            // }
        }

        // play count down sound before 3sec
        if (timeRemaining === 3) {
            playCountDownSound()
        }

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current)
            }
        }
    }, [timerRunning, timeRemaining, isFreePaper, hasSubscription])

    // play audio
    const playCountDownSound = () => {
        const audio = new Audio("/assets/audio/count-down.mp3");
        audio.play();
    };

    const playCorrectAnswerSound = () => {
        const audio = new Audio("/assets/audio/correct-answer.mp3");
        audio.play();
    };

    const playIncorrectAnswerSound = () => {
        const audio = new Audio("/assets/audio/incorrect-answer.mp3");
        audio.play();
    };

    const onCorrectAnswer = () => {
        if (confettiRef.current) {
            confettiRef.current.click(); // Auto-click the button
        }
        playCorrectAnswerSound()
    }

    const onIncorrectAnswer = () => {
        playIncorrectAnswerSound()
    }

    // Toggle timer
    const handleTimerToggle = () => {
        // onCorrectAnswer()
        // onIncorrectAnswer()
        if (timerRunning) {
            setTimerRunning(false)
        } else {
            setTimerRunning(true)
        }
    }

    // Format time as MM:SS
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }

    const handleBookmarkToggle = () => {
    }

    // Calculate timer progress percentage
    const timerProgress = (timeRemaining / data?.timeLimit) * 100

    return (
        <Card className="w-full max-w-3xl mx-auto shadow-md hover:shadow-lg transition-shadow duration-300 relative">

            <ConfettiButton ref={confettiRef} className="invisible absolute left-0 right-0 bottom-0">Confetti 🎉</ConfettiButton>

            <Tabs defaultValue="question" value={activeTab} onValueChange={setActiveTab}>
                <div className="px-6">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <TabsList className="grid w-40 grid-cols-2 rounded-xl">
                            <TabsTrigger variant="primary" value="question" className="cursor-pointer">Question</TabsTrigger>
                            <TabsTrigger variant="primary" value="answer" className="cursor-pointer">Answer</TabsTrigger>
                        </TabsList>
                        <div className="flex items-end space-x-2">
                            {/* premium badge */}
                            {data?.showPremiumBadge && <Badge variant={isFreePaper ? "secondary" : "outline"} className="text-xs">
                                {isFreePaper ? "Free" : "Premium"}
                            </Badge>}

                            {/* timer */}
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <div className="flex gap-0 justify-center items-center">
                                            <Button
                                                variant="outline" size="sm"
                                                className={cn("flex items-center gap-1", timerRunning && "text-primary animate-pulse")}
                                                onClick={handleTimerToggle}
                                                disabled={isPreview}
                                            >
                                                <Clock className="h-4 w-4" />
                                                <span className="sr-only">Timer</span>
                                                <span className="text-sm font-medium">{formatTime(timeRemaining)}</span>
                                            </Button>
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>{timerRunning ? "Pause timer" : "Start timer"}</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            {/* question level */}
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
                                        <Brain className="h-4 w-4" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div className="space-y-2">
                                        <h4 className="font-medium">Question Level</h4>
                                        <p className="text-sm text-muted-foreground">{data?.questionLevel}</p>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            {/* hint */}
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
                                        <LightbulbIcon className="h-4 w-4" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div className="space-y-2">
                                        <h4 className="font-medium">Hint</h4>
                                        <p className="text-sm text-muted-foreground">{data?.hint}</p>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            {/* equation */}
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
                                        <Info className="h-4 w-4" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="min-w-96 max-h-96">
                                    <div className="space-y-2 relative max-w-lg mx-auto">
                                        <h4 className="font-medium">Relevant Equation</h4>
                                        <div className="flex justify-center relative max-w-2lg mx-auto">
                                            <Image
                                                src={(isPreview && data?.equation?.[0]) ? URL.createObjectURL(data.equation[0]) : data.equation || "/placeholder.svg"}
                                                alt="Question"
                                                width={400}
                                                height={400}
                                                className="w-full h-auto object-contain rounded-lg shadow-md"
                                            />
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            {/* bookmark */}
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className={cn("h-8 w-8 rounded-full", bookmarked && "text-primary fill-primary")}
                                            onClick={handleBookmarkToggle}
                                            disabled={isPreview}
                                        >
                                            <BookmarkIcon className={cn("h-4 w-4", bookmarked && "fill-current")} />
                                            <span className="sr-only">{bookmarked ? "Remove bookmark" : "Add bookmark"}</span>
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>{bookmarked ? "Remove bookmark" : "Add bookmark"}</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                        </div>
                    </div>
                </div>

                {timerRunning && (
                    <div className="px-6 pb-2">
                        <Progress value={timerProgress} className="h-1" indicatorClassName="bg-blue-primary" />
                    </div>
                )}

                <CardContent className="">
                    <TabsContent value="question" className="mt-0 space-y-4">

                        <div className="prose dark:prose-invert max-w-none space-y-4">

                            {/* Question */}
                            <div className="prose dark:prose-invert max-w-none">
                                {data.questionFormat === "text" ? (
                                    <p className="">{data.questionText}</p>
                                ) : (
                                    data.questionImage && (
                                        <div className="flex justify-center relative max-w-2lg mx-auto">
                                            <Image
                                                src={(isPreview && data?.questionImage?.[0]) ? URL.createObjectURL(data.questionImage[0]) : data.questionImage || "/placeholder.svg"}
                                                alt="Question"
                                                width={800}
                                                height={800}
                                                className="w-full h-auto object-contain rounded-lg shadow-md"
                                            />
                                        </div>
                                    )
                                )}
                            </div>

                            {/* Options */}
                            {data?.options?.length > 0 && (
                                <div className="space-y-2">
                                    <h3 className="text-md text-muted-foreground">Options:</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {data?.options.map((option, index) => (
                                            <div key={index} className="flex items-start gap-2 relative max-w-lg">
                                                <span className="text-muted-foreground">{String.fromCharCode(65 + index)})</span>
                                                {option.format === "text" ? (
                                                    <span className="text-muted-foreground">{option.text}</span>
                                                ) : (
                                                    option.image && (
                                                        <Image
                                                            src={(isPreview && option?.image?.[0]) ? URL.createObjectURL(option.image[0]) : option.image || "/placeholder.svg"}
                                                            alt={`Option ${String.fromCharCode(65 + index)}`}
                                                            width={300}
                                                            height={300}
                                                            className="w-full h-auto max-h-40 bg-red-900 object-fit rounded-lg shadow-md"
                                                        />
                                                    )
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value="answer" className="mt-0 space-y-4">
                        {(isFreePaper || hasSubscription || isPreview) ? (
                            <div className="prose dark:prose-invert max-w-none">
                                <div className={"relative w-full max-w-2lg mx-auto"}>
                                    {/* Show a loading placeholder while the image loads */}

                                    <Image
                                        src={(isPreview && data?.solutionImage?.[0]) ? URL.createObjectURL(data.solutionImage[0]) : data.solutionImage}
                                        alt={"solution"}
                                        width={800} // Set a high width to ensure quality
                                        height={800} // Set a high height, but controlled via styles
                                        className="w-full h-auto object-contain rounded-lg shadow-lg dark:invert dark:opacity-80"
                                        // onLoadingComplete={() => setLoading(false)}
                                        priority // Loads the image faster
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center border rounded-lg">
                                <HelpCircle className="h-12 w-12 text-muted-foreground" />
                                <h3 className="text-lg font-medium">Answer Locked</h3>
                                <p className="text-sm text-muted-foreground max-w-md">
                                    This answer is only available to subscribers or after the timer completes.
                                </p>
                                <Button variant="primary" className="mt-2">Buy Plan</Button>
                            </div>
                        )}
                    </TabsContent>
                </CardContent>
            </Tabs>

            <CardFooter className="flex flex-col justify-between items-start gap-2">
                {/* Topics */}
                {data?.topics.length > 0 && (
                    <div className="flex flex-row items-start gap-2">
                        <span className="font-medium text-nowrap">Topics :</span>
                        <div className="flex flex-wrap items-center gap-2">
                            {data?.topics?.map((topic) => {
                                const currentTopic = topicOptions?.find((t) => t.value === topic);
                                return (
                                    <Chip
                                        key={topic}
                                        className="gap-1"
                                        variant="light"
                                        color="blue"
                                        radius="md"
                                        size="sm"
                                        border="none"
                                    >
                                        {currentTopic?.label ?? "Unknown"}
                                    </Chip>
                                );
                            })}
                        </div>
                    </div>
                )}

                <div className="text-xs text-muted-foreground text-center w-full">
                    {timerComplete ? "Time's up! Answer revealed." : "Complete the timer to reveal the answer."}
                </div>

                {isPreview && <div className="w-full flex justify-between border-t p-2">
                    <Button variant="outline" onClick={onBack}>Back</Button>
                </div>}
            </CardFooter>
        </Card >
    )
}

export default QuestionCard

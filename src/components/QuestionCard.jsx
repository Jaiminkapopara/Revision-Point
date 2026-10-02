"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import {
    BookmarkIcon,
    Brain,
    Clock,
    HelpCircle,
    Info,
    LightbulbIcon,
    Pencil,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Chip } from "./ui/chip";
import { MathText } from "./ui/math-text";
import { ConfettiButton } from "./ui/magic-ui/confetti";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm, useFieldArray } from "react-hook-form";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { levenshteinDistance } from "@/utils/fuzzy-matcher.utils.js";
import { useMutation } from "@tanstack/react-query";
import { createBookmarkQuestion, deleteBookmarkQuestion } from "@/services/bookmarkQuestions.services";
import { toastError, toastSuccess } from "@/utils/toast.utils";
import { updateQuestionStatus } from "@/services/questions.services";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { set } from "zod";
import { Tooltip } from "./ui/tremor/tremor-tooltip";
import ShareButton from "./share/ShareButton";
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants";

import { useUser } from "@/contexts/UserProvider";

const defaultValues = {
    option_id: "",
    blanks: [],
};

const schema = yup.object().shape({
    option_id: yup.string(),
    blanks: yup.array().of(
        yup.object().shape({
            sequence_number: yup.string().required("sequence number is required"),
            answer_text: yup.string().required("answer is required"),
        })
    ),
});

const QuestionCard = ({
    question,
    answer,
    questionLevel = null,
    hint = "No hint available",
    // equation = "No equation available",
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
    topicOptions,
    showEdit = false,
    onAnswerSubmit,
    isQuizMode = false,
    isReviewMode = false,
    isSubmitting = false,
    // Off by default: a share control has no place mid-exam or in the admin
    // question editor, so each screen opts in explicitly.
    showShare = false,
}) => {

    const { user } = useUser();
    const effectiveHasSubscription = hasSubscription || user?.user_type === "admin";

    const [activeTab, setActiveTab] = useState("question");
    const [timerRunning, setTimerRunning] = useState(false);
    const [timeRemaining, setTimeRemaining] = useState(data?.timeLimit);
    const [timerComplete, setTimerComplete] = useState(false);
    const [bookmarked, setBookmarked] = useState(data?.isBookmarked);
    const [questionStatus, setQuestionStatus] = useState(data?.status || "active");
    const timerRef = useRef(null);
    const confettiRef = useRef(null);

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { fields, append } = useFieldArray({
        name: "blanks",
        control: form.control,
    });

    const updateQuestionStatusMutation = useMutation({
        mutationFn: updateQuestionStatus,
        onSuccess: (data, variables) => {
            setQuestionStatus(variables?.body.status);
            toastSuccess("Question status updated successfully");
            setQuestionStatus(questionStatus === "active" ? "inactive" : "active");
        },
        onError: (error) => {
            toastError(`Error updating question status`, error);
        }
    })

    const addBookmarkQuestion = useMutation({
        mutationFn: createBookmarkQuestion,
        onSuccess: () => {
            setBookmarked(true);
            toastSuccess("Question bookmarked successfully");
        },
        onError: (error) => {
            toastError(`Error bookmarking question`, error);
        }
    })

    const removeBookmarkQuestion = useMutation({
        mutationFn: deleteBookmarkQuestion,
        onSuccess: () => {
            setBookmarked(false);
            toastSuccess("Question bookmarked successfully removed");
        },
        onError: (error) => {
            toastError(`Error removing bookmarked question`, error);
        }
    })

    // on first page show some instructions and give start button
    // on start button click start timer for full paper and for question, generate attempt id and pass to question
    // on submit send attemp id, question id, answer, duration, marks, paper_id 
    // and show next question or final result

    // TODO: add mutation for submit the answer && duration need to set

    const handleQuestionStatusChange = (status) => {
        updateQuestionStatusMutation.mutate({ questionId: data?.questionId, body: { status: status ? "active" : "inactive" } });
    }

    const handleBookmark = () => {
        if (bookmarked) {
            removeBookmarkQuestion.mutate({ bookmarkQuestionId: data?.questionId });
        } else {
            addBookmarkQuestion.mutate({ body: { question_id: data?.questionId } });
        }
    }

    useEffect(() => {
        if (data?.blanks) {
            const blankOptions = data.blanks.map((blank, index) => ({
                sequence_number: index + 1,
                answer_text: isReviewMode ? blank?.answerText : "",
            }));
            form.setValue("blanks", blankOptions);
        }
    }, [data]);

    // Timer logic
    useEffect(() => {
        if (timerRunning && timeRemaining > 0) {
            timerRef.current = setTimeout(() => {
                setTimeRemaining((prev) => prev - 1);
            }, 1000);
        } else if (timeRemaining === 0 && timerRunning) {
            setTimerRunning(false);
            setTimerComplete(true);
            // Auto-switch to answer tab if allowed
            // if (isFreePaper || hasSubscription) {
            //     setActiveTab("answer")
            // }
        }

        // play count down sound before 3sec
        if (timeRemaining === 3) {
            playCountDownSound();
        }

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [timerRunning, timeRemaining, isFreePaper, effectiveHasSubscription]);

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
        playCorrectAnswerSound();
    };

    const onIncorrectAnswer = () => {
        playIncorrectAnswerSound();
    };

    // Toggle timer
    const handleTimerToggle = () => {
        // onCorrectAnswer()
        // onIncorrectAnswer()
        if (timerRunning) {
            setTimerRunning(false);
        } else {
            setTimerRunning(true);
        }
    };

    // Format time as MM:SS
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs
            .toString()
            .padStart(2, "0")}`;
    };

    const showSubmitButton = () => {
        if (
            (form.watch("option_id") ||
            (form.watch("blanks")?.length > 0 &&
                form.watch("blanks")?.[0]?.answer_text?.length > 0)) && !isReviewMode
        ) {
            return true;
        }
    };

    const handleFormSubmit = (formData) => {
        if (data?.questionType?.toLowerCase() === "mcq") {
            const correctOption = data?.options?.find(
                (option) => option.is_correct === 1
            );

            if (!correctOption) {
                console.error("No correct option found!");
                return;
            }

            if (!formData.option_id) {
                console.error("No option selected!");
                return;
            }

            if (formData.option_id === correctOption.option_id) {
                onCorrectAnswer();
            } else {
                onIncorrectAnswer();
            }
        }

        // Enhanced check with fuzzy match
        if (data?.questionType?.toLowerCase() === "fill_in_blank") {
            let allCorrect = true;

            data?.blanks?.forEach((blank) => {
                const currentBlank = formData.blanks.find(
                    (userFill) =>
                        Number(userFill.sequence_number) === blank.sequence_number
                );

                const correct = blank.answer_text?.trim().toLowerCase();
                const input = currentBlank?.answer_text?.trim().toLowerCase();

                const distance = levenshteinDistance(correct, input || "");
                const maxAllowedDistance = Math.ceil(correct.length * 0.2); // allow 25% mismatch

                if (!input || distance > maxAllowedDistance) {
                    allCorrect = false;
                }
            });

            if (allCorrect) {
                onCorrectAnswer();
            } else {
                onIncorrectAnswer();
            }
        }
    };

    const handleAnswerSubmit = (formData) => {
        if (data?.questionType?.toLowerCase() === "mcq") {
            const correctOption = data?.options?.find(
                (option) => option.is_correct === 1
            );

            // if (!correctOption) {
            //     console.error("No correct option found!");
            //     return;
            // }

            if (!formData.option_id) {
                console.error("No option selected!");
                toastError("Please select an option");
                return;
            }

            onAnswerSubmit({ ...formData, is_correct: formData.option_id === correctOption?.option_id ? 1 : 0 }, data)
        }

        // INFO: as in mock and assessment we only support one blank
        // Enhanced check with fuzzy match
        if (data?.questionType?.toLowerCase() === "fill_in_blank") {

            const currentBlank = formData.blanks.find((userFill) => Number(userFill.sequence_number) === data?.blanks?.[0]?.sequence_number);

            const correct = data?.blanks?.[0]?.answer_text?.trim().toLowerCase();
            const input = currentBlank?.answer_text?.trim().toLowerCase();

            if (!input) {
                toastError("Please fill the blank");
                return;
            }

            const distance = levenshteinDistance(correct, input || "");
            const maxAllowedDistance = Math.ceil(correct.length * 0.2); // allow 25% mismatch

            onAnswerSubmit({ ...formData, fill_in_blank_answer: currentBlank?.answer_text, is_correct: distance > maxAllowedDistance ? 0 : 1 }, data)
        }
    };

    // Calculate timer progress percentage
    const timerProgress = (timeRemaining / data?.timeLimit) * 100;

    return (
        <Card className="w-full max-w-3xl lg:w-3xl mx-auto shadow-md hover:shadow-lg transition-shadow duration-300 relative">
            <ConfettiButton
                ref={confettiRef}
                className="invisible absolute left-0 right-0 bottom-0"
            >
                Confetti 🎉
            </ConfettiButton>

            <Tabs
                defaultValue="question"
                value={activeTab}
                onValueChange={setActiveTab}
            >
                <div className="px-6">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <TabsList className={cn("grid rounded-xl", isQuizMode ? "grid-cols-1 w-20" : "grid-cols-2 w-40")}>
                            <TabsTrigger
                                variant="primary"
                                value="question"
                                className="cursor-pointer"
                            >
                                Question
                            </TabsTrigger>
                            {!isQuizMode && <TabsTrigger
                                variant="primary"
                                value="answer"
                                className="cursor-pointer"
                            >
                                Answer
                            </TabsTrigger>}
                        </TabsList>
                        <div className="flex items-end space-x-2">
                            {/* premium badge */}
                            {data?.showPremiumBadge && (
                                <Badge
                                    variant={isFreePaper ? "secondary" : "outline"}
                                    className="text-xs"
                                >
                                    {isFreePaper ? "Free" : "Premium"}
                                </Badge>
                            )}

                            {/* marks */}
                            <Button
                                variant="outline"
                                size="sm"
                                className={"flex items-center gap-1 bg-blue-primary/10 text-blue-primary"}
                            >
                                <span className="text-sm font-medium">
                                    {data?.marks} Marks
                                </span>
                            </Button>

                            {/* timer */}
                            <Tooltip content="Timer">
                                <div className="flex gap-0 justify-center items-center">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className={cn(
                                            "flex items-center gap-1",
                                            timerRunning && "text-primary animate-pulse"
                                        )}
                                        onClick={handleTimerToggle}
                                        disabled={isPreview}
                                    >
                                        <Clock className="h-4 w-4" />
                                        <span className="sr-only">Timer</span>
                                        <span className="text-sm font-medium">
                                            {formatTime(timeRemaining)}
                                        </span>
                                    </Button>
                                </div>
                            </Tooltip>

                            {/* question level */}
                            <Tooltip content="Question Level">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8 rounded-full"
                                >
                                    <div className="font-semibold">
                                        {data?.questionLevel === "easy" && "E"}
                                        {data?.questionLevel === "moderate" && "M"}
                                        {data?.questionLevel === "hard" && "H"}
                                    </div>
                                </Button>
                            </Tooltip>

                            {/* hint */}
                            <Popover>
                                <Tooltip content="Hint">
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8 rounded-full"
                                        >
                                            <LightbulbIcon className="h-4 w-4" />
                                        </Button>
                                    </PopoverTrigger>
                                </Tooltip>
                                <PopoverContent className="w-80">
                                    <div className="space-y-2">
                                        <h4 className="font-medium">Hint</h4>
                                        <p className="text-sm text-muted-foreground">
                                            <MathText>{data?.hint}</MathText>
                                        </p>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            {/* equation */}
                            {/* <Popover>
                                <Tooltip content="Equation">
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8 rounded-full"
                                        >
                                            <Info className="h-4 w-4" />
                                        </Button>
                                    </PopoverTrigger>
                                </Tooltip>
                                <PopoverContent className="min-w-96 max-h-96">
                                    <div className="space-y-2 relative max-w-lg mx-auto">
                                        <h4 className="font-medium">Relevant Equation</h4>
                                        <div className="flex justify-center relative max-w-2lg mx-auto">
                                            <Image
                                                src={
                                                    isPreview && data?.equation?.[0]
                                                        ? URL.createObjectURL(data.equation[0])
                                                        : data.equation || "/placeholder.svg"
                                                }
                                                alt="Question"
                                                width={400}
                                                height={400}
                                                unoptimized
                                                className="w-full h-auto object-contain rounded-lg shadow-md"
                                            />
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover> */}

                            {/* bookmark */}
                            <Tooltip content={bookmarked ? "Remove bookmark" : "Add bookmark"}>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className={cn(
                                        "h-8 w-8 rounded-full",
                                        bookmarked && "text-primary fill-primary"
                                    )}
                                    onClick={handleBookmark}
                                // disabled={isPreview}
                                >
                                    <BookmarkIcon
                                        className={cn("h-4 w-4", bookmarked && "fill-current")}
                                    />
                                    <span className="sr-only">
                                        {bookmarked ? "Remove bookmark" : "Add bookmark"}
                                    </span>
                                </Button>
                            </Tooltip>

                            {/* share */}
                            {showShare && data?.questionId && (
                                <ShareButton
                                    resourceType={SHARE_RESOURCE_TYPES.QUESTION}
                                    resourceId={data.questionId}
                                    title={data?.questionText || "Practice question"}
                                    isLocked={!(isFreePaper || effectiveHasSubscription)}
                                    variant="outline"
                                    className="h-8 w-8 rounded-full"
                                    tooltip="Share Question"
                                />
                            )}
                        </div>
                    </div>
                </div >

                {timerRunning && (
                    <div className="px-6 pb-2">
                        <Progress
                            value={timerProgress}
                            className="h-1"
                            indicatorClassName="bg-blue-primary"
                        />
                    </div>
                )}

                <CardContent className="">
                    <TabsContent value="question" className="mt-0 space-y-4">
                        <div className="prose dark:prose-invert max-w-none space-y-4">
                            {/* Question */}
                            <div className="prose dark:prose-invert max-w-none">
                                {data.questionFormat === "text" ? (
                                    <p className=""><MathText>{data.questionText}</MathText></p>
                                ) : (
                                    data.questionImage && (
                                        <div className="flex justify-center relative max-w-2lg mx-auto">
                                            <Image
                                                src={
                                                    isPreview && data?.questionImage?.[0]
                                                        ? URL.createObjectURL(data.questionImage[0])
                                                        : data.questionImage || "/placeholder.svg"
                                                }
                                                alt="Question"
                                                width={800}
                                                height={800}
                                                unoptimized
                                                className="w-full h-auto object-contain rounded-lg shadow-md"
                                            />
                                        </div>
                                    )
                                )}
                            </div>

                            <Form {...form}>
                                <form
                                    onSubmit={form.handleSubmit(onAnswerSubmit ? handleAnswerSubmit : handleFormSubmit)}
                                    className="space-y-2"
                                >
                                    {/* Options */}
                                    {data?.options?.length > 0 &&
                                        data?.questionType === "mcq" && (
                                            <div className="space-y-2">
                                                <FormField
                                                    control={form.control}
                                                    name="option_id"
                                                    render={({ field }) => (
                                                        <FormItem className="space-y-2">
                                                            <FormLabel className="text-muted-foreground">
                                                                Options:
                                                            </FormLabel>
                                                            <FormControl>
                                                                <RadioGroup
                                                                    onValueChange={field.onChange}
                                                                    defaultValue={field.value}
                                                                    value={isReviewMode ? data?.options?.find((option) => option?.is_correct)?.option_id : field.value}
                                                                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                                                >
                                                                    {data?.options.map((option, index) => (
                                                                        <FormItem
                                                                            key={index}
                                                                            className="flex items-start gap-2 relative max-w-lg"
                                                                        >
                                                                            <FormControl>
                                                                                <div className="flex gap-2 justify-center items-center">
                                                                                    <RadioGroupItem
                                                                                        value={option?.option_id}
                                                                                        disabled={isReviewMode}
                                                                                    />
                                                                                    <span className="text-muted-foreground">
                                                                                        {String.fromCharCode(65 + index)})
                                                                                    </span>
                                                                                </div>
                                                                            </FormControl>
                                                                            <div className={cn("text-muted-foreground", (data?.option_id === option?.option_id && !data?.is_correct && isReviewMode) && "text-red-700 dark:text-red-400 border-red-500 bg-red-400/25 dark:bg-red-400/15 hover:bg-red-400/35 dark:hover:bg-red-400/20 px-2 py-0.5 rounded", (data?.option_id === option?.option_id && data?.is_correct && isReviewMode) && "text-green-700 dark:text-green-400 border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 px-2 py-0.5 rounded")}>
                                                                                {option.format === "text" ? (
                                                                                    <MathText className="">
                                                                                        {option.text}
                                                                                    </MathText>
                                                                                ) : (
                                                                                    option.image && (
                                                                                        <Image
                                                                                            src={
                                                                                                isPreview && option?.image?.[0]
                                                                                                    ? URL.createObjectURL(
                                                                                                        option.image[0]
                                                                                                    )
                                                                                                    : option.image ||
                                                                                                    "/placeholder.svg"
                                                                                            }
                                                                                            alt={`Option ${String.fromCharCode(
                                                                                                65 + index
                                                                                            )}`}
                                                                                            width={200}
                                                                                            height={300}
                                                                                            unoptimized
                                                                                            className="flex-1 h-auto max-h-40 object-fit rounded-lg shadow-md"
                                                                                        />
                                                                                    )
                                                                                )}
                                                                            </div>
                                                                        </FormItem>
                                                                    ))}
                                                                </RadioGroup>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        )}

                                    {/* Fill in the blank */}
                                    {data?.blanks?.length > 0 &&
                                        data.questionType === "fill_in_blank" && (
                                            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                                                {fields.map((field, index) => (
                                                    <FormField
                                                        control={form.control}
                                                        name={`blanks.${index}.answer_text`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormControl>
                                                                    <Input
                                                                        className=""
                                                                        placeholder={`Enter ${index + 1
                                                                            } fill in blank`}
                                                                        {...field}
                                                                        disabled={isReviewMode}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                ))}
                                                {(isReviewMode && data?.fill_in_blank_answer) && <div className={cn("", data?.is_correct ? "text-green-700 dark:text-green-400 border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 px-2 py-0.5 rounded" : "text-red-700 dark:text-red-400 border-red-500 bg-red-400/25 dark:bg-red-400/15 hover:bg-red-400/35 dark:hover:bg-red-400/20 px-2 py-0.5 rounded")}><MathText>{data?.fill_in_blank_answer}</MathText></div>}
                                            </div>
                                        )}

                                    {showSubmitButton() && (
                                        <div className="flex justify-end">
                                            <Button type="submit" variant="gradient" isLoading={isSubmitting}>
                                                Submit
                                            </Button>
                                        </div>
                                    )}
                                </form>
                            </Form>
                        </div>
                    </TabsContent>

                    <TabsContent value="answer" className="mt-0 space-y-4">
                        {isFreePaper || effectiveHasSubscription || isPreview || isReviewMode ? (
                            <div className="prose dark:prose-invert max-w-none">
                                <div className={"relative w-full max-w-2lg mx-auto space-y-4"}>
                                    {/* Show a loading placeholder while the image loads */}

                                    {data.solutionImage && <Image
                                        src={
                                            isPreview && data?.solutionImage?.[0]
                                                ? URL.createObjectURL(data.solutionImage[0])
                                                : data.solutionImage
                                        }
                                        alt={"solution"}
                                        width={800} // Set a high width to ensure quality
                                        height={500} // Set a high height, but controlled via styles
                                        unoptimized
                                        className="w-full h-auto object-contain rounded-lg shadow-lg"
                                        // onLoadingComplete={() => setLoading(false)}
                                        priority // Loads the image faster
                                    />}

                                    <div className="text-md"><MathText>{data?.solutionText}</MathText></div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center border rounded-lg">
                                <HelpCircle className="h-12 w-12 text-muted-foreground" />
                                <h3 className="text-lg font-medium">Answer Locked</h3>
                                <p className="text-sm text-muted-foreground max-w-md">
                                    This answer is only available to subscribers or after the
                                    timer completes.
                                </p>
                                <Button variant="primary" className="mt-2">
                                    Buy Plan
                                </Button>
                            </div>
                        )}
                    </TabsContent>
                </CardContent>
            </Tabs >

            <CardFooter className="flex flex-col justify-between items-start gap-2">
                {/* Topics */}
                {data?.topics?.length > 0 && (
                    <div className="flex flex-row items-start gap-2">
                        <span className="font-medium text-nowrap">Topics :</span>
                        <div className="flex flex-wrap items-center gap-2">
                            {data?.topics?.map((topic) => {
                                const currentTopic = topicOptions?.find(
                                    (t) => t.value === topic
                                );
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
                    {timerComplete
                        ? "Time's up! Answer revealed."
                        : "Complete the timer to reveal the answer."}
                </div>

                {isPreview && (
                    <div className="w-full flex justify-between border-t p-2">
                        <Button variant="outline" onClick={onBack}>
                            Back
                        </Button>
                    </div>
                )}

                {(!isPreview && showEdit) && (
                    <div className="w-full flex justify-end items-center border-t pt-2 gap-4">
                        {onEditQuestion && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="gap-1 cursor-pointer"
                                onClick={() => onEditQuestion(data)}
                            >
                                <Pencil className="h-4 w-4" /> Edit
                            </Button>
                        )}
                        <div className="flex items-center gap-2">
                            <Label>Change Question Status</Label>
                            <Switch
                                checked={data?.status === "active" || questionStatus === "active"}
                                onCheckedChange={handleQuestionStatusChange}
                                className="cursor-pointer"
                            />
                        </div>
                    </div>
                )}
            </CardFooter>
        </Card>
    );
};

export default QuestionCard;

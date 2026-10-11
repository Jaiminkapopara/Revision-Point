"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, Eye, Lightbulb, Lock } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { MathText } from "@/components/ui/math-text";
import { cn } from "@/lib/utils";

const DIFFICULTY_COLORS = { easy: "green", moderate: "yellow", hard: "red" };

/**
 * Read-only rendering of one publicly shared question.
 *
 * Built to be correct whether or not the answer data is present: when the
 * viewer has not earned it, the server sends options with no `isCorrect` field
 * and blanks with only a `sequenceNumber`. Nothing here infers an answer, so a
 * locked card has nothing to reveal in the DOM for someone reading the page
 * source.
 */
export default function SharedQuestionCard({ question, index, answersVisible, topicNames = {} }) {
    const [showAnswer, setShowAnswer] = useState(false);

    if (!question) return null;

    const hasSolution = Boolean(question.solutionText || question.solutionImage);
    const correctOptionIds = new Set(
        (question.options || []).filter((option) => option.isCorrect).map((option) => option.optionId)
    );

    return (
        <Card className="w-full overflow-hidden">
            <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-primary/10 text-sm font-semibold text-blue-primary">
                            {index + 1}
                        </span>
                        {question.questionLevel && (
                            <Chip
                                variant="light"
                                color={DIFFICULTY_COLORS[question.questionLevel] || "blue"}
                                radius="md"
                                size="sm"
                                border="none"
                            >
                                <span className="capitalize">{question.questionLevel}</span>
                            </Chip>
                        )}
                    </div>
                    {Number(question.marks) > 0 && (
                        <span className="shrink-0 text-sm text-muted-foreground">
                            {question.marks} mark{Number(question.marks) === 1 ? "" : "s"}
                        </span>
                    )}
                </div>

                <div className="prose dark:prose-invert max-w-none">
                    {question.questionFormat === "image" && question.questionImage ? (
                        <Image
                            src={question.questionImage}
                            alt={`Question ${index + 1}`}
                            width={800}
                            height={600}
                            unoptimized
                            className="h-auto w-full rounded-lg object-contain shadow-sm"
                        />
                    ) : (
                        <MathText as="p" className="text-base leading-relaxed">
                            {question.questionText}
                        </MathText>
                    )}
                </div>

                {question.equation && (
                    <Image
                        src={question.equation}
                        alt="Supporting equation"
                        width={500}
                        height={200}
                        unoptimized
                        className="h-auto max-h-48 w-auto rounded-lg object-contain"
                    />
                )}

                {question.questionType === "mcq" && question.options?.length > 0 && (
                    <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {question.options.map((option) => {
                            const isCorrect = showAnswer && answersVisible && correctOptionIds.has(option.optionId);
                            return (
                                <li
                                    key={option.optionId}
                                    className={cn(
                                        "flex items-center gap-3.5 rounded-2xl border px-4 py-3 text-sm transition-all duration-200",
                                        isCorrect
                                            ? "border-green-500 bg-green-50/80 text-green-900 dark:bg-green-950/30 dark:text-green-200"
                                            : "border-slate-200/90 bg-white dark:border-neutral-800 dark:bg-card"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "flex size-9 min-w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                                            isCorrect
                                                ? "bg-green-600 text-white"
                                                : "border-[1.5px] border-blue-primary bg-white text-slate-900 dark:bg-transparent dark:text-slate-100"
                                        )}
                                    >
                                        {option.label}
                                    </div>
                                    <div className="min-w-0 flex-1 font-medium text-slate-900 dark:text-slate-100">
                                        {option.format === "image" && option.image ? (
                                            <Image
                                                src={option.image}
                                                alt={`Option ${option.label}`}
                                                width={200}
                                                height={160}
                                                unoptimized
                                                className="h-auto max-h-32 w-auto rounded object-contain"
                                            />
                                        ) : (
                                            <MathText>{option.text}</MathText>
                                        )}
                                    </div>
                                    {isCorrect && <Check className="size-4 shrink-0 text-green-600" />}
                                </li>
                            );
                        })}
                    </ul>
                )}

                {question.questionType === "fill_in_blank" && (
                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: Math.max(question.blankCount || 1, 1) }).map((_, blankIndex) => {
                            const answer = answersVisible && showAnswer ? question.blanks?.[blankIndex]?.answerText : null;
                            return (
                                <div
                                    key={blankIndex}
                                    className={cn(
                                        "min-w-32 rounded-md border border-dashed px-3 py-2 text-sm",
                                        answer
                                            ? "border-green-500 bg-green-400/15 text-green-700 dark:text-green-400"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    {answer ? <MathText>{answer}</MathText> : `Answer ${blankIndex + 1}`}
                                </div>
                            );
                        })}
                    </div>
                )}

                {question.topics?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                        {question.topics.map((topicId) =>
                            topicNames[topicId] ? (
                                <Chip key={topicId} variant="light" color="blue" radius="md" size="xs" border="none">
                                    {topicNames[topicId]}
                                </Chip>
                            ) : null
                        )}
                    </div>
                )}

                {answersVisible ? (
                    <div className="border-t pt-3">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="gap-2 text-blue-primary"
                            onClick={() => setShowAnswer((previous) => !previous)}
                        >
                            <Eye className="size-4" />
                            {showAnswer ? "Hide answer" : "Show answer"}
                            <ChevronDown className={cn("size-4 transition-transform", showAnswer && "rotate-180")} />
                        </Button>

                        {showAnswer && (
                            <div className="mt-3 space-y-3">
                                {question.hint && (
                                    <div className="flex items-start gap-2 rounded-md bg-amber-500/10 p-3 text-sm">
                                        <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-500" />
                                        <MathText>{question.hint}</MathText>
                                    </div>
                                )}
                                {hasSolution && (
                                    <div className="space-y-2 rounded-md border bg-muted/40 p-3">
                                        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                            Worked solution
                                        </p>
                                        {question.solutionImage && (
                                            <Image
                                                src={question.solutionImage}
                                                alt="Worked solution"
                                                width={800}
                                                height={500}
                                                unoptimized
                                                className="h-auto w-full rounded object-contain"
                                            />
                                        )}
                                        {question.solutionText && (
                                            <MathText className="text-sm">{question.solutionText}</MathText>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex items-center gap-2 border-t pt-3 text-sm text-muted-foreground">
                        <Lock className="size-4 shrink-0" />
                        <span>Answer and worked solution are locked</span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

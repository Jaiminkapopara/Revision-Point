"use client";

import { CheckCircle2, Clock, ShieldCheck, Target, Trophy, XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

import ShareHeader from "./ShareHeader";
import ShareCta from "./ShareCta";

/** Bands used for the headline colour and the one-line verdict. */
const scoreBand = (percentage) => {
    if (percentage >= 80) return { label: "Excellent", tone: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" };
    if (percentage >= 60) return { label: "Good effort", tone: "text-blue-primary", bar: "bg-blue-primary" };
    if (percentage >= 40) return { label: "Keep practising", tone: "text-amber-600 dark:text-amber-400", bar: "bg-amber-500" };
    return { label: "Room to grow", tone: "text-rose-600 dark:text-rose-400", bar: "bg-rose-500" };
};

const formatDuration = (totalSeconds) => {
    const seconds = Number(totalSeconds || 0);
    if (!seconds) return null;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 1) return `${seconds}s`;
    if (minutes < 60) return `${minutes}m`;
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

/**
 * Public result card.
 *
 * Shows the score and the topic breakdown — never which questions were answered
 * which way, and never the sharer's email. The server only sends aggregates, so
 * there is nothing more to show even if this component asked for it.
 */
export default function SharedResultView({ payload }) {
    const { attempt = {}, paper = {}, access = {}, share, appPath, viewer } = payload;

    const percentage = Number(attempt.percentage || 0);
    const band = scoreBand(percentage);
    const timeTaken = formatDuration(attempt.totalTimeSeconds);
    const isOwner = access.isOwner;

    return (
        <main className="w-full">
            <ShareHeader share={share} resourceType={payload.resourceType} />

            <section className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
                <Card className="overflow-hidden">
                    <div className="bg-gradient-to-br from-blue-primary/10 to-indigo-500/5 px-6 py-8 text-center">
                        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-background shadow-sm">
                            <Trophy className={cn("size-7", band.tone)} />
                        </div>

                        <p className="text-sm text-muted-foreground">
                            {isOwner ? "You scored" : `${attempt.scoredBy} scored`}
                        </p>

                        <p className={cn("mt-1 text-5xl font-bold tabular-nums", band.tone)}>{percentage}%</p>

                        <p className="mt-1 text-muted-foreground">
                            {attempt.scoredMarks} of {attempt.totalMarks} marks · {band.label}
                        </p>

                        {paper.title && (
                            <p className="mt-4 text-lg font-semibold">{paper.title}</p>
                        )}

                        <div className="mt-2 flex flex-wrap justify-center gap-2">
                            {paper.paperGroupTitle && (
                                <Chip variant="light" color="blue" radius="pill" size="sm" border="none">
                                    {paper.paperGroupTitle}
                                </Chip>
                            )}
                            {paper.subjectName && (
                                <Chip variant="light" color="indigo" radius="pill" size="sm" border="none">
                                    {paper.subjectName}
                                </Chip>
                            )}
                            {paper.difficultyLevel && (
                                <Chip variant="light" color="purple" radius="pill" size="sm" border="none">
                                    <span className="capitalize">{paper.difficultyLevel}</span>
                                </Chip>
                            )}
                        </div>
                    </div>

                    <CardContent className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">
                        <div className="rounded-lg border p-3 text-center">
                            <CheckCircle2 className="mx-auto size-4 text-emerald-500" />
                            <p className="mt-1 text-xl font-bold tabular-nums">{attempt.correctCount}</p>
                            <p className="text-xs text-muted-foreground">Correct</p>
                        </div>
                        <div className="rounded-lg border p-3 text-center">
                            <XCircle className="mx-auto size-4 text-rose-500" />
                            <p className="mt-1 text-xl font-bold tabular-nums">{attempt.incorrectCount}</p>
                            <p className="text-xs text-muted-foreground">Incorrect</p>
                        </div>
                        <div className="rounded-lg border p-3 text-center">
                            <Target className="mx-auto size-4 text-blue-primary" />
                            <p className="mt-1 text-xl font-bold tabular-nums">{attempt.totalQuestions}</p>
                            <p className="text-xs text-muted-foreground">Questions</p>
                        </div>
                        <div className="rounded-lg border p-3 text-center">
                            <Clock className="mx-auto size-4 text-amber-500" />
                            <p className="mt-1 text-xl font-bold tabular-nums">{timeTaken || "—"}</p>
                            <p className="text-xs text-muted-foreground">Time taken</p>
                        </div>
                    </CardContent>
                </Card>

                {attempt.topicBreakdown?.length > 0 && (
                    <Card>
                        <CardContent className="space-y-4 p-5">
                            <h2 className="font-semibold">Topic breakdown</h2>
                            <div className="space-y-3">
                                {attempt.topicBreakdown.map((topic) => (
                                    <div key={topic.topicName} className="space-y-1.5">
                                        <div className="flex items-baseline justify-between gap-2 text-sm">
                                            <span className="truncate">{topic.topicName}</span>
                                            <span className="shrink-0 tabular-nums text-muted-foreground">
                                                {topic.correctInTopic}/{topic.questionsInTopic} · {topic.percentage}%
                                            </span>
                                        </div>
                                        <Progress
                                            value={topic.percentage}
                                            className="h-1.5"
                                            indicatorClassName={scoreBand(topic.percentage).bar}
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {isOwner && (
                    <p className="flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                        <ShieldCheck className="size-4 text-emerald-500" />
                        Only your score and topic breakdown are public — never your answers or account details.
                    </p>
                )}

                <ShareCta
                    isAuthenticated={viewer?.isAuthenticated}
                    hasAccess={access.hasAccess}
                    isFree={access.isFree}
                    appPath={appPath}
                    price={paper.price}
                    lockedCount={0}
                    unlockLabel="Try this paper yourself"
                    openLabel="Try this paper yourself"
                />
            </section>
        </main>
    );
}

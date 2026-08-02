"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, GraduationCap, Medal, Star, Timer } from "lucide-react";

import { Chip } from "@/components/ui/chip";
import { getAllQuestionTopics } from "@/services/questionTopics.services";
import { formatDurationMinutes } from "@/lib/share";

import ShareHeader from "./ShareHeader";
import ShareCta from "./ShareCta";
import SharedQuestionCard from "./SharedQuestionCard";
import LockedQuestionsTeaser from "./LockedQuestionsTeaser";

const DIFFICULTY_COLORS = { easy: "green", moderate: "yellow", hard: "red" };

/** Public preview of one paper: the headline stats, a few real questions, a CTA. */
export default function SharedPaperView({ payload }) {
    const { paper = {}, questions = [], access = {}, share, appPath, viewer } = payload;

    // Topic names come from a separate endpoint that needs auth, so signed-out
    // visitors simply see questions without topic chips rather than an error.
    const { data: topics } = useQuery({
        queryKey: ["shareTopics"],
        queryFn: getAllQuestionTopics,
        select: (response) => response?.data?.result,
        enabled: Boolean(viewer?.isAuthenticated),
        retry: false,
        refetchOnWindowFocus: false,
    });

    const topicNames = useMemo(() => {
        const map = {};
        (topics || []).forEach((topic) => {
            map[topic.topic_id] = topic.topic_name;
        });
        return map;
    }, [topics]);

    const durationMinutes = formatDurationMinutes(paper.durationSeconds);

    const stats = [
        { icon: BookOpen, label: "Questions", value: paper.questionCount || 0 },
        durationMinutes ? { icon: Timer, label: "Duration", value: `${durationMinutes} min` } : null,
        paper.totalMarks ? { icon: Star, label: "Total marks", value: paper.totalMarks } : null,
        paper.difficultyLevel ? { icon: Medal, label: "Difficulty", value: paper.difficultyLevel, capitalize: true } : null,
    ].filter(Boolean);

    return (
        <main className="w-full">
            <ShareHeader share={share} resourceType={payload.resourceType} />

            <section className="bg-blue-tertiary/40 dark:bg-muted/20">
                <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8">
                    <div className="flex flex-wrap items-center gap-2">
                        {paper.paperCategoryTitle && (
                            <Chip variant="light" color="blue" radius="pill" size="sm" border="none">
                                {paper.paperCategoryTitle}
                            </Chip>
                        )}
                        {paper.paperGroupTitle && (
                            <Chip variant="light" color="indigo" radius="pill" size="sm" border="none">
                                {paper.paperGroupTitle}
                            </Chip>
                        )}
                        {paper.difficultyLevel && (
                            <Chip
                                variant="light"
                                color={DIFFICULTY_COLORS[paper.difficultyLevel] || "blue"}
                                radius="pill"
                                size="sm"
                                border="none"
                            >
                                <span className="capitalize">{paper.difficultyLevel}</span>
                            </Chip>
                        )}
                        {access.isFree && (
                            <Chip variant="light" color="green" radius="pill" size="sm" border="none">
                                Free
                            </Chip>
                        )}
                    </div>

                    <h1 className="text-3xl font-bold text-blue-secondary sm:text-4xl dark:text-white">
                        {paper.title}
                    </h1>

                    {paper.description && (
                        <p className="max-w-3xl text-muted-foreground">{paper.description}</p>
                    )}

                    {(paper.schoolName || paper.boardName || paper.subjectName) && (
                        <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <GraduationCap className="size-4" />
                            {[paper.schoolName, paper.boardName, paper.subjectName, paper.paperYear]
                                .filter(Boolean)
                                .join(" · ")}
                        </p>
                    )}

                    <dl className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                        {stats.map((stat) => (
                            <div key={stat.label} className="rounded-xl border bg-background/70 p-3">
                                <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <stat.icon className="size-3.5" />
                                    {stat.label}
                                </dt>
                                <dd className={`mt-1 text-xl font-bold ${stat.capitalize ? "capitalize" : ""}`}>
                                    {stat.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-xl font-semibold">
                        {access.unlockedAll ? "Questions" : "Sample questions"}
                    </h2>
                    {!access.unlockedAll && paper.lockedQuestionCount > 0 && (
                        <p className="text-sm text-muted-foreground">
                            Showing {questions.length} of {paper.questionCount}
                        </p>
                    )}
                </div>

                {questions.length > 0 ? (
                    <div className="space-y-4">
                        {questions.map((question, index) => (
                            <SharedQuestionCard
                                key={question.questionId}
                                question={question}
                                index={index}
                                answersVisible={access.answersVisible}
                                topicNames={topicNames}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
                        This paper doesn&apos;t have any published questions yet.
                    </p>
                )}

                <LockedQuestionsTeaser lockedCount={paper.lockedQuestionCount} />

                <ShareCta
                    isAuthenticated={viewer?.isAuthenticated}
                    hasAccess={access.hasAccess}
                    isFree={access.isFree}
                    appPath={appPath}
                    price={paper.groupPrice || paper.price}
                    lockedCount={paper.lockedQuestionCount}
                    unlockLabel="Unlock this pack"
                    openLabel="Practise this paper"
                />
            </section>
        </main>
    );
}

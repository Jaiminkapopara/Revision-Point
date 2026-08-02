"use client";

import Image from "next/image";
import { BookOpen, Lock, LockOpen, Star, Timer } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { formatDurationMinutes } from "@/lib/share";

import ShareHeader from "./ShareHeader";
import ShareCta from "./ShareCta";

const DIFFICULTY_COLORS = { easy: "green", moderate: "yellow", hard: "red" };

/**
 * Public preview of a paper pack — the unit people actually buy.
 *
 * Lists the papers with an honest lock icon on each, so a visitor can see the
 * size and shape of what is on offer before deciding.
 */
export default function SharedGroupView({ payload }) {
    const { paperGroup = {}, papers = [], access = {}, share, appPath, viewer } = payload;

    return (
        <main className="w-full">
            <ShareHeader share={share} resourceType={payload.resourceType} />

            <section className="bg-blue-tertiary/40 dark:bg-muted/20">
                <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-8 md:flex-row">
                    <div className="relative h-48 w-full shrink-0 md:h-56 md:w-64">
                        <Image
                            src={paperGroup.imageUrl || "/assets/images/papers/paper-group.png"}
                            alt={paperGroup.title || "Paper pack"}
                            fill
                            unoptimized
                            className="object-contain"
                        />
                    </div>

                    <div className="flex-1 space-y-3 text-center md:text-left">
                        <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                            {paperGroup.paperCategoryTitle && (
                                <Chip variant="light" color="blue" radius="pill" size="sm" border="none">
                                    {paperGroup.paperCategoryTitle}
                                </Chip>
                            )}
                            {paperGroup.subjectName && (
                                <Chip variant="light" color="indigo" radius="pill" size="sm" border="none">
                                    {paperGroup.subjectName}
                                </Chip>
                            )}
                            {access.hasAccess && (
                                <Chip variant="light" color="green" radius="pill" size="sm" border="none">
                                    You own this
                                </Chip>
                            )}
                        </div>

                        <h1 className="text-3xl font-bold text-blue-secondary sm:text-4xl dark:text-white">
                            {paperGroup.title}
                        </h1>

                        {paperGroup.description && (
                            <p className="text-muted-foreground">{paperGroup.description}</p>
                        )}

                        <p className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground md:justify-start">
                            <span className="flex items-center gap-1.5">
                                <BookOpen className="size-4" />
                                {paperGroup.paperCount} paper{paperGroup.paperCount === 1 ? "" : "s"}
                            </span>
                            {Number(paperGroup.price) > 0 && (
                                <span className="text-lg font-bold text-foreground">£{paperGroup.price}</span>
                            )}
                        </p>
                    </div>
                </div>
            </section>

            <section className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
                <h2 className="text-xl font-semibold">What&apos;s inside</h2>

                {papers.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {papers.map((paper) => {
                            const durationMinutes = formatDurationMinutes(paper.durationSeconds);
                            return (
                                <Card key={paper.paperId} className={cn("transition-shadow hover:shadow-md")}>
                                    <CardContent className="space-y-2 p-4">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="font-medium">{paper.title}</h3>
                                            <span
                                                className={cn(
                                                    "flex size-7 shrink-0 items-center justify-center rounded-full",
                                                    paper.isLocked
                                                        ? "bg-orange-500/15 text-orange-600"
                                                        : "bg-green-500/15 text-green-600"
                                                )}
                                                title={paper.isLocked ? "Locked" : "Available"}
                                            >
                                                {paper.isLocked ? <Lock className="size-3.5" /> : <LockOpen className="size-3.5" />}
                                            </span>
                                        </div>

                                        {paper.description && (
                                            <p className="line-clamp-2 text-sm text-muted-foreground">{paper.description}</p>
                                        )}

                                        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <BookOpen className="size-3.5" />
                                                {paper.questionCount} questions
                                            </span>
                                            {durationMinutes && (
                                                <span className="flex items-center gap-1">
                                                    <Timer className="size-3.5" />
                                                    {durationMinutes} min
                                                </span>
                                            )}
                                            {Number(paper.totalMarks) > 0 && (
                                                <span className="flex items-center gap-1">
                                                    <Star className="size-3.5" />
                                                    {paper.totalMarks} marks
                                                </span>
                                            )}
                                            {paper.difficultyLevel && (
                                                <Chip
                                                    variant="light"
                                                    color={DIFFICULTY_COLORS[paper.difficultyLevel] || "blue"}
                                                    radius="md"
                                                    size="xs"
                                                    border="none"
                                                >
                                                    <span className="capitalize">{paper.difficultyLevel}</span>
                                                </Chip>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                ) : (
                    <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
                        This pack doesn&apos;t have any published papers yet.
                    </p>
                )}

                {paperGroup.hiddenPaperCount > 0 && (
                    <p className="text-center text-sm text-muted-foreground">
                        + {paperGroup.hiddenPaperCount} more paper{paperGroup.hiddenPaperCount === 1 ? "" : "s"} in this pack
                    </p>
                )}

                <ShareCta
                    isAuthenticated={viewer?.isAuthenticated}
                    hasAccess={access.hasAccess}
                    isFree={Number(paperGroup.price) === 0}
                    appPath={appPath}
                    price={paperGroup.price}
                    lockedCount={0}
                    unlockLabel="Unlock this pack"
                    openLabel="Open this pack"
                />
            </section>
        </main>
    );
}

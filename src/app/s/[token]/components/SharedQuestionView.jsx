"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";

import { Chip } from "@/components/ui/chip";

import ShareHeader from "./ShareHeader";
import ShareCta from "./ShareCta";
import SharedQuestionCard from "./SharedQuestionCard";

/**
 * A single shared question.
 *
 * The question itself always shows — that is the whole point of sending someone
 * one question. What stays behind the paywall is the answer, the hint and the
 * worked solution, which is where the value of a paid paper actually sits.
 */
export default function SharedQuestionView({ payload }) {
    const { question, paper = {}, access = {}, share, appPath, viewer } = payload;

    return (
        <main className="w-full">
            <ShareHeader share={share} resourceType={payload.resourceType} />

            <section className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        {paper.paperCategoryTitle && (
                            <Chip variant="light" color="blue" radius="pill" size="sm" border="none">
                                {paper.paperCategoryTitle}
                            </Chip>
                        )}
                        {paper.subjectName && (
                            <Chip variant="light" color="indigo" radius="pill" size="sm" border="none">
                                {paper.subjectName}
                            </Chip>
                        )}
                        {access.isFree && (
                            <Chip variant="light" color="green" radius="pill" size="sm" border="none">
                                Free
                            </Chip>
                        )}
                    </div>

                    <h1 className="text-2xl font-bold text-blue-secondary sm:text-3xl dark:text-white">
                        Practice question
                    </h1>

                    {paper.title && (
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                            <BookOpen className="size-4" />
                            From{" "}
                            <Link href={appPath || "/"} className="font-medium text-blue-primary hover:underline">
                                {paper.title}
                            </Link>
                        </p>
                    )}
                </div>

                <SharedQuestionCard question={question} index={0} answersVisible={access.answersVisible} />

                <ShareCta
                    isAuthenticated={viewer?.isAuthenticated}
                    hasAccess={access.hasAccess}
                    isFree={access.isFree}
                    appPath={appPath}
                    price={paper.price}
                    lockedCount={0}
                    unlockLabel="Unlock the full paper"
                    openLabel="Open the full paper"
                />
            </section>
        </main>
    );
}

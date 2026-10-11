import { Badge } from "@/components/ui/badge";
import { BookOpen, CalendarDays, Download, Medal, Sparkles, Star, Timer } from "lucide-react";
import DownloadButton from "./common/DownloadButton";
import { cn } from "@/lib/utils";

export default function PaperDetailsCard({ data, className }) {
    if (!data) return null;

    const boardAndSubject = [data?.board_name, data?.subject_name].filter(Boolean).join(" • ");
    const durationMinutes = data?.duration ? Math.round(Number(data.duration) / 60) : null;

    return (
        <div
            className={cn(
                "relative w-full overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-r from-blue-950/20 via-card to-purple-950/20 dark:from-blue-950/40 dark:via-background/95 dark:to-purple-950/30 p-5 sm:p-6 shadow-sm backdrop-blur-sm transition-all",
                className
            )}
        >
            {/* Subtle ambient gradient orbs */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
                {/* Left Section: Subject/Board, Title, Description */}
                <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        {boardAndSubject && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20">
                                <BookOpen size={12} />
                                {boardAndSubject}
                            </span>
                        )}
                        {data?.is_premium === 1 && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                                <Sparkles size={12} />
                                Premium
                            </span>
                        )}
                        {data?.paper_year && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border/50">
                                <CalendarDays size={12} />
                                {data.paper_year}
                            </span>
                        )}
                    </div>

                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground leading-snug">
                        {data?.paper_title}
                    </h1>

                    {data?.paper_description && (
                        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 max-w-3xl leading-relaxed">
                            {data.paper_description}
                        </p>
                    )}
                </div>

                {/* Right Section: Stats Pills & Download Button */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:justify-end shrink-0">
                    {/* Duration Pill */}
                    {durationMinutes !== null && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-medium text-purple-600 dark:text-purple-300">
                            <Timer className="size-4 shrink-0 text-purple-500" />
                            <span>
                                <strong>{durationMinutes}</strong> Min
                            </span>
                        </div>
                    )}

                    {/* Marks Pill */}
                    {data?.total_marks !== undefined && data?.total_marks !== null && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm font-medium text-amber-600 dark:text-amber-300">
                            <Star className="size-4 shrink-0 text-amber-500" />
                            <span>
                                <strong>{data.total_marks}</strong> Marks
                            </span>
                        </div>
                    )}

                    {/* Difficulty Pill */}
                    {data?.difficulty_level && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-300 capitalize">
                            <Medal className="size-4 shrink-0 text-emerald-500" />
                            <span>
                                <strong>{data.difficulty_level}</strong>
                            </span>
                        </div>
                    )}

                    {/* Download Paper Button */}
                    {data?.paper_image_path && (
                        <DownloadButton
                            size="sm"
                            variant="outline"
                            className="rounded-xl border-blue-500/30 hover:bg-blue-500/10 hover:border-blue-500/50 text-blue-600 dark:text-blue-400 font-medium px-3.5 py-1.5 h-auto text-xs sm:text-sm"
                            fileUrl={data.paper_image_path}
                        >
                            <Download size={14} className="mr-1.5" /> Download Paper
                        </DownloadButton>
                    )}
                </div>
            </div>
        </div>
    );
}

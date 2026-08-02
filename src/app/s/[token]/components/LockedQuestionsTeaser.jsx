"use client";

import { Lock } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

/**
 * Stand-in for the questions a visitor has not unlocked.
 *
 * Renders bars of nothing rather than real blurred content: CSS blur is a
 * visual effect, so blurring genuine questions would still ship them in the
 * HTML for anyone who opens devtools. The locked questions were never fetched
 * from the database at all — this is only the shape of what is missing.
 */
export default function LockedQuestionsTeaser({ lockedCount }) {
    if (!lockedCount || lockedCount <= 0) return null;

    return (
        <div className="relative">
            <div className="space-y-3" aria-hidden="true">
                {[0, 1].map((row) => (
                    <Card key={row} className="overflow-hidden opacity-60">
                        <CardContent className="space-y-3 p-5">
                            <div className="h-4 w-1/3 rounded bg-muted" />
                            <div className="h-4 w-full rounded bg-muted" />
                            <div className="h-4 w-4/5 rounded bg-muted" />
                            <div className="grid grid-cols-2 gap-2 pt-2">
                                <div className="h-9 rounded-lg bg-muted" />
                                <div className="h-9 rounded-lg bg-muted" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-background/40 to-background">
                <div className="flex flex-col items-center gap-2 rounded-full bg-background px-5 py-3 shadow-lg ring-1 ring-border">
                    <span className="flex items-center gap-2 font-medium">
                        <Lock className="size-4 text-blue-primary" />
                        {lockedCount} more question{lockedCount === 1 ? "" : "s"}
                    </span>
                </div>
            </div>
        </div>
    );
}

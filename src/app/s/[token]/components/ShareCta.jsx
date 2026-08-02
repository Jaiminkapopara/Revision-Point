"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Sparkles, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { buildAuthUrl } from "@/utils/redirect.utils";

/**
 * The conversion block at the bottom of every share page.
 *
 * Three states, because the right ask depends entirely on who is looking:
 *   signed out            -> create a free account (returning here afterwards)
 *   signed in, locked     -> unlock the pack
 *   signed in, unlocked   -> just open it, they already own this
 */
export default function ShareCta({
    isAuthenticated,
    hasAccess,
    isFree,
    appPath,
    price,
    lockedCount,
    unlockLabel = "Unlock full access",
    openLabel = "Open in Revision Point",
}) {
    const pathname = usePathname();

    if (isAuthenticated && (hasAccess || isFree)) {
        return (
            <div className="rounded-xl border bg-card p-5 text-center shadow-sm">
                <p className="mb-3 text-sm text-muted-foreground">
                    {hasAccess ? "You already have access to this." : "This one is free to practise."}
                </p>
                <Link href={appPath || "/"}>
                    <Button variant="primary" size="lg" className="gap-2">
                        {openLabel}
                        <ArrowRight className="size-4" />
                    </Button>
                </Link>
            </div>
        );
    }

    if (isAuthenticated) {
        return (
            <div className="overflow-hidden rounded-xl border bg-gradient-to-br from-blue-primary/10 to-indigo-500/5 p-6 text-center shadow-sm">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-blue-primary/15 text-blue-primary">
                    <Lock className="size-5" />
                </div>
                <h3 className="text-lg font-semibold">
                    {lockedCount > 0 ? `${lockedCount} more questions are waiting` : "Unlock the full paper"}
                </h3>
                <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
                    Unlock to practise every question, check your answers and see the worked solutions.
                </p>
                <Link href={appPath || "/"} className="mt-4 inline-block">
                    <Button variant="primary" size="lg" className="gap-2">
                        {unlockLabel}
                        {Number(price) > 0 && <span className="font-semibold">· £{price}</span>}
                        <ArrowRight className="size-4" />
                    </Button>
                </Link>
            </div>
        );
    }

    // Signed out: bring them back to this exact share page after they join, so
    // the thing they clicked on is still in front of them.
    return (
        <div className="overflow-hidden rounded-xl border bg-gradient-to-br from-blue-primary/10 to-indigo-500/5 p-6 text-center shadow-sm">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-blue-primary/15 text-blue-primary">
                <Sparkles className="size-5" />
            </div>
            <h3 className="text-lg font-semibold">Create a free account to keep going</h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
                {lockedCount > 0
                    ? `See all ${lockedCount} remaining questions, check your answers and track your progress.`
                    : "Check your answers, see worked solutions and track your progress over time."}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <Link href={buildAuthUrl("/sign-up", pathname)}>
                    <Button variant="primary" size="lg" className="gap-2">
                        <UserPlus className="size-4" />
                        Sign up free
                    </Button>
                </Link>
                <Link href={buildAuthUrl("/sign-in", pathname)}>
                    <Button variant="primary-outline" size="lg">
                        I already have an account
                    </Button>
                </Link>
            </div>
        </div>
    );
}

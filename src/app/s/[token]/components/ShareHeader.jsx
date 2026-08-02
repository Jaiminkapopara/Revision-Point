"use client";

import { Gift, Share2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SHARE_TYPE_LABELS } from "@/utils/constants/share-constants";
import { formatExpiry } from "@/lib/share";

/**
 * The band at the top of every share page. Naming the person who shared is what
 * makes the link feel like a recommendation from a friend rather than an ad.
 */
export default function ShareHeader({ share, resourceType }) {
    const sharerName = share?.sharedByName;
    const expiry = formatExpiry(share?.expiresAt);
    const typeLabel = SHARE_TYPE_LABELS[resourceType] || "Link";

    return (
        <div className="border-b bg-blue-tertiary/60 dark:bg-muted/30">
            <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-2 text-sm">
                    <span className="flex size-8 items-center justify-center rounded-full bg-blue-primary/10 text-blue-primary">
                        {share?.isOwnLink ? <Share2 className="size-4" /> : <Gift className="size-4" />}
                    </span>
                    <span className="text-muted-foreground">
                        {share?.isOwnLink ? (
                            <>This is <span className="font-medium text-foreground">your</span> share link — here is what others see.</>
                        ) : sharerName ? (
                            <>
                                <span className="font-medium text-foreground">{sharerName}</span> shared this with you
                            </>
                        ) : (
                            "Shared with you"
                        )}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {expiry && expiry !== "expired" && (
                        <span className="text-xs text-muted-foreground">Link {expiry}</span>
                    )}
                    <Badge variant="outline" className="bg-background">{typeLabel}</Badge>
                </div>
            </div>
        </div>
    );
}

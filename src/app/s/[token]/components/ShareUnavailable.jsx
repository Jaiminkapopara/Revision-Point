"use client";

import Link from "next/link";
import { LinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SHARE_UNAVAILABLE_COPY, SHARE_UNAVAILABLE_REASONS } from "@/utils/constants/share-constants";

/**
 * Every dead-end a share link can reach. The reason is spelled out because
 * "expired", "revoked" and "never existed" call for different next steps, and a
 * bare 404 would make all three look like a bug in the product.
 */
export default function ShareUnavailable({ reason, titleOverride, descriptionOverride }) {
    const copy = SHARE_UNAVAILABLE_COPY[reason] || SHARE_UNAVAILABLE_COPY[SHARE_UNAVAILABLE_REASONS.NOT_FOUND];

    return (
        <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                <LinkIcon className="size-7 text-muted-foreground" />
            </div>

            <div className="space-y-2">
                <h1 className="text-2xl font-bold">{titleOverride || copy.title}</h1>
                <p className="text-muted-foreground">{descriptionOverride || copy.description}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/">
                    <Button variant="primary">Explore Revision Point</Button>
                </Link>
                <Link href="/papers">
                    <Button variant="primary-outline">Browse practice papers</Button>
                </Link>
            </div>
        </main>
    );
}

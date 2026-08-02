"use client";

import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";

import { recordShareView, resolveShareLink } from "@/services/shares.services";
import { SHARE_QUERY_KEYS, SHARE_RESOURCE_TYPES, SHARE_UNAVAILABLE_REASONS } from "@/utils/constants/share-constants";
import CatLoader from "@/components/loaders/CatLoader";

import ShareUnavailable from "./components/ShareUnavailable";
import SharedPaperView from "./components/SharedPaperView";
import SharedQuestionView from "./components/SharedQuestionView";
import SharedGroupView from "./components/SharedGroupView";
import SharedCategoryView from "./components/SharedCategoryView";
import SharedResultView from "./components/SharedResultView";

/**
 * Client half of the share landing page.
 *
 * Two jobs the server render cannot do:
 *  1. Re-fetch with the viewer's auth header, so someone who already owns the
 *     paper sees it unlocked instead of the stranger's preview.
 *  2. Count the view — deliberately not done during the server render, because
 *     that also fires for WhatsApp/Slack/Google crawlers fetching the unfurl.
 */
export default function SharedResourceView({ token, initialPayload }) {
    const hasRecordedView = useRef(false);

    const { data: payload, isLoading } = useQuery({
        queryKey: SHARE_QUERY_KEYS.SHARED_RESOURCE(token),
        queryFn: () => resolveShareLink({ token }),
        select: (response) => response?.data?.result,
        enabled: Boolean(token),
        // Seed from the server render so there is never a blank first paint,
        // then refetch immediately in case this viewer is signed in.
        initialData: initialPayload ? { data: { result: initialPayload } } : undefined,
        retry: 1,
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        // A ref rather than a dependency guard: StrictMode invokes effects twice
        // in development, and a link should not gain two views for one open.
        if (!token || hasRecordedView.current || !payload?.available) return;
        hasRecordedView.current = true;

        // Fire and forget. Failing to count a view must never break the page.
        recordShareView({ token }).catch(() => { });
    }, [token, payload?.available]);

    if (isLoading && !payload) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center p-6">
                <CatLoader />
            </main>
        );
    }

    // A null payload means the API itself was unreachable, which is not the
    // same as a dead link — say so rather than claiming the link is invalid.
    if (!payload) {
        return (
            <ShareUnavailable
                reason={SHARE_UNAVAILABLE_REASONS.NOT_FOUND}
                titleOverride="We couldn't load this link"
                descriptionOverride="Something went wrong on our side. Please refresh the page or try again in a moment."
            />
        );
    }

    if (!payload.available) return <ShareUnavailable reason={payload.reason} />;

    switch (payload.resourceType) {
        case SHARE_RESOURCE_TYPES.PAPER:
            return <SharedPaperView payload={payload} />;
        case SHARE_RESOURCE_TYPES.QUESTION:
            return <SharedQuestionView payload={payload} />;
        case SHARE_RESOURCE_TYPES.PAPER_GROUP:
            return <SharedGroupView payload={payload} />;
        case SHARE_RESOURCE_TYPES.PAPER_CATEGORY:
            return <SharedCategoryView payload={payload} />;
        case SHARE_RESOURCE_TYPES.ATTEMPT:
            return <SharedResultView payload={payload} />;
        default:
            return <ShareUnavailable reason={SHARE_UNAVAILABLE_REASONS.RESOURCE_UNAVAILABLE} />;
    }
}

import { fetchSharedResource } from "@/lib/server-api";
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants";
import { formatDurationMinutes } from "@/lib/share";
import SharedResourceView from "./SharedResourceView";

/**
 * Public landing page for every share link: /s/<token>.
 *
 * Rendered on the server so link unfurls in WhatsApp, iMessage, Slack and X get
 * real title/description tags — a crawler never runs our client JavaScript, so
 * a client-only page would unfurl as a blank card.
 *
 * The server render is always anonymous. <SharedResourceView> re-fetches on the
 * client with the viewer's token, which is what unlocks a paper they already
 * own without ever caching a personalised page.
 */

const SITE_NAME = "Revision Point";

/** One-line summary of a share payload, used for the unfurl description. */
const buildDescription = (payload) => {
    if (!payload?.available) return "This link is no longer available on Revision Point.";

    const sharer = payload.share?.sharedByName;
    const by = sharer ? ` Shared by ${sharer}.` : "";

    switch (payload.resourceType) {
        case SHARE_RESOURCE_TYPES.PAPER: {
            const paper = payload.paper || {};
            const bits = [
                paper.questionCount ? `${paper.questionCount} questions` : null,
                formatDurationMinutes(paper.durationSeconds) ? `${formatDurationMinutes(paper.durationSeconds)} min` : null,
                paper.totalMarks ? `${paper.totalMarks} marks` : null,
                paper.difficultyLevel || null,
            ].filter(Boolean);
            return `${bits.join(" · ")}.${by} Practise it free on ${SITE_NAME}.`.trim();
        }
        case SHARE_RESOURCE_TYPES.QUESTION: {
            const question = payload.question || {};
            const text = (question.questionText || "").trim();
            if (text) return `${text.slice(0, 150)}${text.length > 150 ? "…" : ""}`;
            return `A practice question from ${payload.paper?.title || SITE_NAME}.${by}`;
        }
        case SHARE_RESOURCE_TYPES.PAPER_GROUP: {
            const group = payload.paperGroup || {};
            const count = group.paperCount ? `${group.paperCount} papers` : "Practice papers";
            return `${count}${group.subjectName ? ` · ${group.subjectName}` : ""}.${by} Available on ${SITE_NAME}.`;
        }
        case SHARE_RESOURCE_TYPES.PAPER_CATEGORY: {
            const category = payload.paperCategory || {};
            return (
                category.description ||
                `${category.groupCount || 0} paper packs to practise with.${by} Browse them on ${SITE_NAME}.`
            );
        }
        case SHARE_RESOURCE_TYPES.ATTEMPT: {
            const attempt = payload.attempt || {};
            return `${attempt.scoredBy || "A student"} scored ${attempt.scoredMarks}/${attempt.totalMarks} (${attempt.percentage}%) on ${payload.paper?.title || "a paper"}. Try it yourself on ${SITE_NAME}.`;
        }
        default:
            return `Shared with you on ${SITE_NAME}.`;
    }
};

/** Headline for the unfurl card. */
const buildTitle = (payload) => {
    if (!payload?.available) return `Link unavailable · ${SITE_NAME}`;

    switch (payload.resourceType) {
        case SHARE_RESOURCE_TYPES.PAPER:
            return `${payload.paper?.title || "Practice paper"} · ${SITE_NAME}`;
        case SHARE_RESOURCE_TYPES.QUESTION:
            return `Practice question · ${payload.paper?.title || SITE_NAME}`;
        case SHARE_RESOURCE_TYPES.PAPER_GROUP:
            return `${payload.paperGroup?.title || "Paper pack"} · ${SITE_NAME}`;
        case SHARE_RESOURCE_TYPES.PAPER_CATEGORY:
            return `${payload.paperCategory?.title || "Practice papers"} · ${SITE_NAME}`;
        case SHARE_RESOURCE_TYPES.ATTEMPT:
            return `${payload.attempt?.percentage}% on ${payload.paper?.title || "a paper"} · ${SITE_NAME}`;
        default:
            return SITE_NAME;
    }
};

/**
 * Picture for the unfurl.
 *
 * Signed S3 URLs are skipped on purpose — they expire in minutes, and social
 * networks cache an unfurl for days, so a signed URL would turn into a broken
 * image in every chat the link was ever pasted into. A stable brand asset is
 * the only correct choice here.
 */
const buildImage = () => "/assets/images/home/offers/paper.png";

export async function generateMetadata({ params }) {
    const { token } = await params;
    const payload = await fetchSharedResource(token);

    const title = buildTitle(payload);
    const description = buildDescription(payload);
    const image = buildImage();

    // A dead or unresolvable link must not be indexed; a live one is genuine
    // reach, which is the entire point of public share pages.
    const indexable = Boolean(payload?.available);

    return {
        title,
        description,
        robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
        openGraph: {
            title,
            description,
            siteName: SITE_NAME,
            type: "website",
            images: [{ url: image }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}

export default async function SharePage({ params }) {
    const { token } = await params;
    const initialPayload = await fetchSharedResource(token);

    return <SharedResourceView token={token} initialPayload={initialPayload} />;
}

/**
 * Share resource types. Must stay in lockstep with the backend enum in
 * src/enum/shareResourceTypes.enum.js — these strings are the wire format.
 */
export const SHARE_RESOURCE_TYPES = {
    PAPER: "paper",
    QUESTION: "question",
    PAPER_GROUP: "paper_group",
    PAPER_CATEGORY: "paper_category",
    ATTEMPT: "attempt",
};

/** How each type is described to the person doing the sharing. */
export const SHARE_TYPE_LABELS = {
    [SHARE_RESOURCE_TYPES.PAPER]: "Paper",
    [SHARE_RESOURCE_TYPES.QUESTION]: "Question",
    [SHARE_RESOURCE_TYPES.PAPER_GROUP]: "Paper pack",
    [SHARE_RESOURCE_TYPES.PAPER_CATEGORY]: "Collection",
    [SHARE_RESOURCE_TYPES.ATTEMPT]: "Result",
};

export const SHARE_UNAVAILABLE_REASONS = {
    NOT_FOUND: "not_found",
    REVOKED: "revoked",
    EXPIRED: "expired",
    VIEW_LIMIT_REACHED: "view_limit_reached",
    RESOURCE_UNAVAILABLE: "resource_unavailable",
};

/** Copy for every way a link can stop working, so none of them reads as a bug. */
export const SHARE_UNAVAILABLE_COPY = {
    [SHARE_UNAVAILABLE_REASONS.NOT_FOUND]: {
        title: "This link doesn't exist",
        description: "Double-check the address — it may have been mistyped or trimmed by the app you copied it from.",
    },
    [SHARE_UNAVAILABLE_REASONS.REVOKED]: {
        title: "This link was turned off",
        description: "The person who shared it has since revoked the link. Ask them for a fresh one.",
    },
    [SHARE_UNAVAILABLE_REASONS.EXPIRED]: {
        title: "This link has expired",
        description: "Share links can be set to expire. This one has passed its date — ask for a new link.",
    },
    [SHARE_UNAVAILABLE_REASONS.VIEW_LIMIT_REACHED]: {
        title: "This link has been used up",
        description: "It was set to allow a limited number of opens, and that limit has been reached.",
    },
    [SHARE_UNAVAILABLE_REASONS.RESOURCE_UNAVAILABLE]: {
        title: "This content is no longer available",
        description: "The paper or question behind this link has been removed or is no longer published.",
    },
};

export const SHARE_EXPIRY_OPTIONS = [
    { value: "", label: "Never expires" },
    { value: "1", label: "1 day" },
    { value: "7", label: "7 days" },
    { value: "30", label: "30 days" },
    { value: "90", label: "90 days" },
];

export const SHARE_QUERY_KEYS = {
    MY_SHARE_LINKS: ["shareLinks", "mine"],
    SHARE_LINK_STATS: (shareId) => ["shareLinks", "stats", shareId],
    SHARED_RESOURCE: (token) => ["shareLinks", "resolve", token],
};

/** Path segment each paper type lives under in the app. */
export const PAPER_TYPE_ROUTE_SEGMENTS = {
    past_paper: "papers",
    mock: "mock-papers",
    assessment: "assessment-papers",
};

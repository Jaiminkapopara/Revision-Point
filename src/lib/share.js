import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants";

/**
 * Turn the relative `sharePath` the API returns into an absolute URL.
 *
 * Built from the browser's own origin rather than an env var, so the link is
 * always for the domain the user is actually on — localhost in development, the
 * apex domain in production, a preview URL on a preview deploy. Nothing to keep
 * in sync and nothing to get wrong.
 */
export const buildShareUrl = (sharePath) => {
    if (!sharePath) return "";
    if (/^https?:\/\//i.test(sharePath)) return sharePath;
    if (typeof window === "undefined") return sharePath;
    return `${window.location.origin}${sharePath.startsWith("/") ? "" : "/"}${sharePath}`;
};

/** Default message that travels with a link into WhatsApp, email and the rest. */
export const buildShareMessage = ({ resourceType, title, sharerName }) => {
    const name = (title || "").trim();

    switch (resourceType) {
        case SHARE_RESOURCE_TYPES.QUESTION:
            return name ? `Try this practice question: ${name}` : "Try this practice question on Revision Point";
        case SHARE_RESOURCE_TYPES.PAPER_GROUP:
            return name ? `Check out the "${name}" paper pack on Revision Point` : "Check out this paper pack on Revision Point";
        case SHARE_RESOURCE_TYPES.PAPER_CATEGORY:
            return name ? `Browse "${name}" practice papers on Revision Point` : "Browse practice papers on Revision Point";
        case SHARE_RESOURCE_TYPES.ATTEMPT:
            return name
                ? `${sharerName ? `${sharerName} just` : "I just"} finished "${name}" on Revision Point — see the result`
                : "See this Revision Point result";
        case SHARE_RESOURCE_TYPES.PAPER:
        default:
            return name ? `Practise "${name}" on Revision Point` : "Practise this paper on Revision Point";
    }
};

/**
 * Deep links for the share sheet.
 *
 * Every value is encodeURIComponent'd before it goes into a query string —
 * titles routinely contain "&", "+" and "#", any of which would silently
 * truncate the shared text otherwise.
 */
export const buildSocialShareTargets = ({ url, message }) => {
    const encodedUrl = encodeURIComponent(url || "");
    const encodedMessage = encodeURIComponent(message || "");
    const encodedBoth = encodeURIComponent(`${message ? `${message} ` : ""}${url || ""}`);

    return [
        {
            key: "whatsapp",
            label: "WhatsApp",
            href: `https://wa.me/?text=${encodedBoth}`,
            className: "hover:border-[#25D366]/60 hover:text-[#25D366]",
        },
        {
            key: "telegram",
            label: "Telegram",
            href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedMessage}`,
            className: "hover:border-[#229ED9]/60 hover:text-[#229ED9]",
        },
        {
            key: "x",
            label: "X",
            href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedMessage}`,
            className: "hover:border-foreground/40",
        },
        {
            key: "facebook",
            label: "Facebook",
            href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
            className: "hover:border-[#1877F2]/60 hover:text-[#1877F2]",
        },
        {
            key: "email",
            label: "Email",
            href: `mailto:?subject=${encodedMessage}&body=${encodedBoth}`,
            className: "hover:border-amber-500/60 hover:text-amber-600",
        },
    ];
};

/**
 * Copy text to the clipboard.
 *
 * navigator.clipboard needs a secure context, so it is missing on plain-http
 * LAN testing and inside some in-app browsers — exactly where people paste
 * share links. The offscreen-textarea path keeps the button working there.
 */
export const copyToClipboard = async (text) => {
    if (!text) return false;

    try {
        if (navigator?.clipboard?.writeText && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // fall through to the legacy path
    }

    try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        return copied;
    } catch {
        return false;
    }
};

/**
 * Hand off to the OS share sheet when there is one.
 *
 * @returns {Promise<"shared"|"cancelled"|"unsupported">} so the caller can tell
 *          a deliberate dismissal from a device that never offered the sheet,
 *          and only fall back to copying in the latter case.
 */
export const shareViaNativeSheet = async ({ url, title, text }) => {
    if (typeof navigator === "undefined" || !navigator.share) return "unsupported";

    try {
        await navigator.share({ url, title, text });
        return "shared";
    } catch (error) {
        if (error?.name === "AbortError") return "cancelled";
        return "unsupported";
    }
};

/** "3 days left", "expires today", or null when the link never expires. */
export const formatExpiry = (expiresAt) => {
    if (!expiresAt) return null;

    const expiry = new Date(expiresAt).getTime();
    if (Number.isNaN(expiry)) return null;

    const msLeft = expiry - Date.now();
    if (msLeft <= 0) return "expired";

    const daysLeft = Math.floor(msLeft / (24 * 60 * 60 * 1000));
    if (daysLeft >= 1) return `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`;

    const hoursLeft = Math.floor(msLeft / (60 * 60 * 1000));
    if (hoursLeft >= 1) return `${hoursLeft} hour${hoursLeft === 1 ? "" : "s"} left`;

    return "expires within the hour";
};

/** Paper duration is stored in seconds; screens show whole minutes. */
export const formatDurationMinutes = (durationSeconds) => {
    const seconds = Number(durationSeconds || 0);
    if (!seconds) return null;
    return Math.round(seconds / 60);
};

/**
 * Post-auth redirects.
 *
 * A `?redirect=` parameter is attacker-controllable — it arrives in a URL that
 * anyone can craft and send to a victim. Accepting it blindly turns the sign-in
 * page into an open redirect: a convincing phishing hop that starts on the real
 * revisionpoint.com. So only same-origin, path-relative destinations are ever
 * honoured, and everything else silently falls back to the home page.
 */
const DEFAULT_REDIRECT = "/";

export const getSafeRedirectPath = (value, fallback = DEFAULT_REDIRECT) => {
    if (typeof value !== "string" || !value) return fallback;

    // Must be a single leading slash. "//evil.com" and "/\evil.com" are both
    // read as protocol-relative URLs by browsers, so neither may pass.
    if (!value.startsWith("/")) return fallback;
    if (value.startsWith("//") || value.startsWith("/\\")) return fallback;

    // A scheme anywhere means it is not the relative path it is pretending to be.
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return fallback;

    return value;
};

/**
 * Build a sign-in/sign-up URL that returns the user to where they were.
 * The home page is already the default landing spot, so it is left off rather
 * than trailing a pointless `?redirect=%2F` around the auth screens.
 */
export const buildAuthUrl = (authPath, redirectTo) => {
    const safe = getSafeRedirectPath(redirectTo, null);
    if (!safe || safe === DEFAULT_REDIRECT) return authPath;
    return `${authPath}?redirect=${encodeURIComponent(safe)}`;
};

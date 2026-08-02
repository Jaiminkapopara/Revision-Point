/**
 * Server-side API access for public pages.
 *
 * Deliberately plain `fetch` rather than the axios `api` instance: that one
 * exists to attach a localStorage token and to force a sign-out on 401, neither
 * of which means anything during a server render. Requests from here are always
 * anonymous — the signed-in view is fetched again on the client.
 */

const isProduction = process.env.NEXT_PUBLIC_PROD === "true";

const BASE_URL = isProduction ? process.env.NEXT_PUBLIC_BASE_URL_PROD : process.env.NEXT_PUBLIC_BASE_URL_LOCAL;

/** How long a server render will wait on the API before giving up. */
const REQUEST_TIMEOUT_MS = 8000;

/**
 * Fetch the public payload for a share token.
 *
 * Never throws: this feeds `generateMetadata` and the first paint of a page a
 * stranger clicked from WhatsApp. If the API is slow or down we want a plain
 * page and a client-side retry, not a 500 on someone's first impression of the
 * product.
 *
 * @returns {Promise<object|null>} the `result` payload, or null if unreachable
 */
export const fetchSharedResource = async (token) => {
    if (!token || !BASE_URL) return null;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(`${BASE_URL}/shares/${encodeURIComponent(token)}`, {
            // Share links are revocable and their lock state depends on the
            // viewer, so a cached copy would be actively wrong.
            cache: "no-store",
            headers: { Accept: "application/json" },
            signal: controller.signal,
        });

        if (!response.ok) return null;

        const body = await response.json();
        return body?.result || null;
    } catch {
        return null;
    } finally {
        clearTimeout(timeout);
    }
};

import { api, handleApiError } from "@/utils/api";

/**
 * Share links.
 *
 * `resolveShareLink` and `recordShareView` are public — they work signed out.
 * Everything else is owner-scoped and needs the auth header the `api`
 * interceptor attaches.
 */

export const createShareLink = async (data) => {
    try {
        const response = await api.post(`/shares`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
};

export const getMyShareLinks = async (data = {}) => {
    try {
        const response = await api.get(`/shares`, { params: data.status ? { status: data.status } : undefined });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
};

export const getShareLinkStats = async (data) => {
    try {
        const response = await api.get(`/shares/${data.shareId}/stats`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
};

export const revokeShareLink = async (data) => {
    try {
        const response = await api.delete(`/shares/${data.shareId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
};

/**
 * Resolve a token from the browser. Runs through `api` so a signed-in viewer
 * gets their unlocked version of the same link — the server render is always
 * anonymous, and this is what upgrades it.
 */
export const resolveShareLink = async (data) => {
    try {
        const response = await api.get(`/shares/${data.token}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
};

/**
 * Count one human opening the link. Fire-and-forget: a failed count must never
 * interfere with reading the page, so callers ignore the rejection.
 */
export const recordShareView = async (data) => {
    try {
        const response = await api.post(`/shares/${data.token}/view`, {
            referrer: typeof document !== "undefined" ? document.referrer || null : null,
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
};

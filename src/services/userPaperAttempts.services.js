import { api, handleApiError } from "@/utils/api";

export const getUserPaperAttempts = async () => {
    try {
        const response = await api.get(`/user-paper-attempts`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getUserPaperAttemptsByPaperId = async (data) => {
    try {
        const response = await api.get(`/user-paper-attempts/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createPaperAttempt = async (data) => {
    try {
        const response = await api.post(`/user-paper-attempts/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getPaperAttemptAnalyticsByAttemptId = async (data) => {
    try {
        const response = await api.get(`/user-paper-attempts/${data.attemptId}/analytics`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

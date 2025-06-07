import { api, handleApiError } from "@/utils/api";

export const getUserQuestionAnswers = async () => {
    try {
        const response = await api.get(`/user-question-answers`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getUserQuestionAnswersByAttemptId = async (data) => {
    try {
        const response = await api.get(`/user-question-answers/${data.attemptId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createUserQuestionAnswer = async (data) => {
    try {
        const response = await api.post(`/user-question-answers`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

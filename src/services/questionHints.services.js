import { api, handleApiError } from "@/utils/api";

export const getHintByQuestionId = async (data) => {
    try {
        const response = await api.get(`/question-hints/questions/${data.questionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createHint = async (data) => {
    try {
        const response = await api.post(`/question-hints/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateHint = async (data) => {
    try {
        const response = await api.put(`/question-hints/${data.hintId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteHint = async (data) => {
    try {
        const response = await api.delete(`/question-hints/${data.hintId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
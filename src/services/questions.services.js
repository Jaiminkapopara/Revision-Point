import { api, handleApiError } from "@/utils/api";

export const getAllQuestionsByPaperId = async (data) => {
    try {
        const response = await api.get(`/questions/papers/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveQuestionsByPaperId = async (data) => {
    try {
        const response = await api.get(`/questions/active/papers/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getAllQuestionsWithDetailsByPaperId = async (data) => {
    try {
        const response = await api.get(`/questions/all/papers/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getQuestionById = async (data) => {
    try {
        const response = await api.get(`/questions/${data.questionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getLastQuestion = async (data) => {
    try {
        const response = await api.get(`/questions/last`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createQuestion = async (data) => {
    try {
        const response = await api.post(`/questions/`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateQuestion = async (data) => {
    try {
        const response = await api.put(`/questions/${data.questionId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteQuestion = async (data) => {
    try {
        const response = await api.delete(`/questions/${data.questionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateQuestionStatus = async (data) => {
    try {
        const response = await api.put(`/questions/${data.questionId}/status`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
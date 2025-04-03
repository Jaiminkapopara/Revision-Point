import { api, handleApiError } from "@/utils/api";

export const getEquationsByQuestionId = async (data) => {
    try {
        const response = await api.get(`/question-equations/questions/${data.questionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createEquations = async (data) => {
    try {
        const response = await api.post(`/question-equations/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateEquations = async (data) => {
    try {
        const response = await api.put(`/question-equations/${data.equationId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteEquations = async (data) => {
    try {
        const response = await api.delete(`/question-equations/${data.equationId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
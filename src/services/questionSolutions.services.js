import { api, handleApiError } from "@/utils/api";

export const getSolutionByQuestionId = async (data) => {
    try {
        const response = await api.get(`/question-solutions/questions/${data.questionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createSolution = async (data) => {
    try {
        const response = await api.post(`/question-solutions/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSolution = async (data) => {
    try {
        const response = await api.put(`/question-solutions/${data.solutionId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSolution = async (data) => {
    try {
        const response = await api.delete(`/question-solutions/${data.solutionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
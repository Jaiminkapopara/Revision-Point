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

export const getDailyQuestions = async (data) => {
    try {
        const response = await api.get(`/questions/daily`);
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
        const response = await api.put(`/questions/${data.questionId}`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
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

export const bulkCreateQuestions = async (data) => {
    try {
        const response = await api.post(`/questions/bulk/${data.paperId}`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            // Larger zips can take a while to upload and then to process server-side.
            timeout: 5 * 60 * 1000,
            ...(data.onUploadProgress ? { onUploadProgress: data.onUploadProgress } : {}),
        });
        return { success: true, data: response.data };
    } catch (error) {
        // Preserve the structured validation payload so the dialog can list
        // exactly which rows to fix.
        const responseData = error?.response?.data;
        throw {
            success: false,
            message: responseData?.message || responseData?.error || "Something went wrong while importing the CSV.",
            errors: Array.isArray(responseData?.errors) ? responseData.errors : [],
            totalRows: responseData?.totalRows ?? 0,
            status: error?.response?.status || 500,
        };
    }
}
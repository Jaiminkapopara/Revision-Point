import { api, handleApiError } from "@/utils/api";

export const getAllBookmarkQuestions = async () => {
    try {
        const response = await api.get('/bookmark-questions/all');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getUserBookmarkQuestions = async () => {
    try {
        const response = await api.get('/bookmark-questions/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createBookmarkQuestion = async (data) => {
    console.log("data", data);
    try {
        const response = await api.post('/bookmark-questions/', data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteBookmarkQuestion = async (data) => {
    try {
        const response = await api.delete(`/bookmark-questions/${data.bookmarkQuestionId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
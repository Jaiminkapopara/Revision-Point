import { api, handleApiError } from "@/utils/api";

export const getAllBookmarkPapers = async () => {
    try {
        const response = await api.get('/bookmark-papers/all');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getUserBookmarkPapers = async () => {
    try {
        const response = await api.get('/bookmark-papers/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createBookmarkPaper = async (data) => {
    try {
        const response = await api.post('/bookmark-papers/', data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteBookmarkPaper = async (data) => {
    try {
        const response = await api.delete(`/bookmark-papers/${data.bookmarkPaperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
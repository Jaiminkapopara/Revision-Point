import { api, handleApiError } from "@/utils/api";

export const getAllEducationBoards = async () => {
    try {
        const response = await api.get('/education-boards/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveEducationBoards = async () => {
    try {
        const response = await api.get('/education-boards/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getEducationBoardById = async (data) => {
    try {
        const response = await api.get(`/education-boards/${data.boardId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createEducationBoard = async (data) => {
    try {
        const response = await api.post(`/education-boards/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateEducationBoard = async (data) => {
    try {
        const response = await api.put(`/education-boards/${data.boardId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteEducationBoard = async (data) => {
    try {
        const response = await api.delete(`/education-boards/${data.boardId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}


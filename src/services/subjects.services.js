import { api, handleApiError } from "@/utils/api";

export const getAllSubjects = async () => {
    try {
        const response = await api.get('/subjects/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveSubjects = async () => {
    try {
        const response = await api.get('/subjects/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSubjectById = async (data) => {
    try {
        const response = await api.get(`/subjects/${data.subjectId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createSubject = async (data) => {
    try {
        const response = await api.post(`/subjects/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSubject = async (data) => {
    try {
        const response = await api.put(`/subjects/${data.subjectId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSubject = async (data) => {
    try {
        const response = await api.delete(`/subjects/${data.subjectId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
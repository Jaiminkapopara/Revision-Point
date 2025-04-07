import { api, handleApiError } from "@/utils/api";

export const getAllSchools = async () => {
    try {
        const response = await api.get('/schools/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveSchools = async () => {
    try {
        const response = await api.get('/schools/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolById = async (data) => {
    try {
        const response = await api.get(`/schools/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createSchool = async (data) => {
    try {
        const response = await api.post(`/schools/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSchool = async (data) => {
    try {
        const response = await api.put(`/schools/${data.schoolId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSchool = async (data) => {
    try {
        const response = await api.delete(`/schools/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
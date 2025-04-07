import { api, handleApiError } from "@/utils/api";

export const getAllStandards = async () => {
    try {
        const response = await api.get('/standards/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveStandards = async () => {
    try {
        const response = await api.get('/standards/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getStandardById = async (data) => {
    try {
        const response = await api.get(`/standards/${data.standardId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createStandard = async (data) => {
    try {
        const response = await api.post(`/standards/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateStandard = async (data) => {
    try {
        const response = await api.put(`/standards/${data.standardId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteStandard = async (data) => {
    try {
        const response = await api.delete(`/standards/${data.standardId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
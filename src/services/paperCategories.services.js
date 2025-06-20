import { api, handleApiError } from "@/utils/api";

export const getAllPaperCategories = async () => {
    try {
        const response = await api.get('/paper-categories/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActivePaperCategories = async () => {
    try {
        const response = await api.get('/paper-categories/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getPaperCategoryById = async (data) => {
    try {
        const response = await api.get(`/paper-categories/${data.paperCategoryId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getPaperCategoryByPaperType = async (data) => {
    try {
        const response = await api.get(`/paper-categories/paper-type/${data.paperType}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getPaperCategoryByAgeGroup = async (data) => {
    try {
        const response = await api.get(`/paper-categories/age-group/${data.ageGroup}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getAgeGroupPaperCategoryById = async (data) => {
    try {
        const response = await api.get(`/paper-categories/${data.paperCategoryId}/age-group`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createPaperCategory = async (data) => {
    try {
        const response = await api.post(`/paper-categories/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updatePaperCategory = async (data) => {
    try {
        const response = await api.put(`/paper-categories/${data.paperCategoryId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deletePaperCategory = async (data) => {
    try {
        const response = await api.delete(`/paper-categories/${data.paperCategoryId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
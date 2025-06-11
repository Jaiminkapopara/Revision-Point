import { api, handleApiError } from "@/utils/api";

export const getAllPaperGroups = async () => {
    try {
        const response = await api.get('/paper-groups/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActivePaperGroups = async () => {
    try {
        const response = await api.get('/paper-groups/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getPaperTypeByGroupId = async (data) => {
    try {
        const response = await api.get(`/paper-groups/paper-type/${data.paperGroupId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getPaperGroupById = async (data) => {
    try {
        const response = await api.get(`/paper-groups/${data.paperGroupId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createPaperGroup = async (data) => {
    try {
        const response = await api.post(`/paper-groups/`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updatePaperGroup = async (data) => {
    try {
        const response = await api.put(`/paper-groups/${data.paperGroupId}`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deletePaperGroup = async (data) => {
    try {
        const response = await api.delete(`/paper-groups/${data.paperGroupId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const purchasePaperGroupByCoin = async (data) => {
    try {
        const response = await api.post(`/paper-groups/purchase/coin`, data.body)
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
import { api, handleApiError } from "@/utils/api";

export const getAllUserCoins = async () => {
    try {
        const response = await api.get('/coins/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getCoinByUserId = async () => {
    try {
        const response = await api.get('/coins/user');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createCoin = async (data) => {
    try {
        const response = await api.post('/coins/', data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateCoin = async (data) => {
    try {
        const response = await api.put(`/coins/user`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateCoinsHistory = async (data) => {
    try {
        const response = await api.put(`/coins/user/history`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
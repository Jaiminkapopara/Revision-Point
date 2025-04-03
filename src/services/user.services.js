import { api, handleApiError } from "@/utils/api";

export const getUserById = async () => {
    try {
        const response = await api.get('/users/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
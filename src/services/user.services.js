import { api, handleApiError } from "@/utils/api";

export const getUserById = async (data) => {
    try {
        const response = await api.get(`/users/${data.userId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
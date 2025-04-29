import { api, handleApiError } from "@/utils/api";

export const getPurchaseHistoryByUserId = async (data) => {
    try {
        const response = await api.get(`/purchase-history/${data.userId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
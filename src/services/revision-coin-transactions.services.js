import { api, handleApiError } from "@/utils/api";

export const getRevisionCoinTransactionsByUserId = async (data) => {
    try {
        const response = await api.get(`/revision-coin-transactions/${data.userId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
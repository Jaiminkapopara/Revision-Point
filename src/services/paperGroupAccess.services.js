import { api, handleApiError } from "@/utils/api";

export const getUserPaperGroupAccess = async () => {
    try {
        const response = await api.get(`/paper-access/user`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getUserPaperGroupAccessByPaperGroupId = async (data) => {
    try {
        const response = await api.get(`/paper-access/${data.paperGroupId}/user`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
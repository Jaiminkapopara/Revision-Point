import { api, handleApiError } from "@/utils/api";

export const createContact = async (data) => {
    try {
        const response = await api.post('/contacts/', data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getAllContacts = async () => {
    try {
        const response = await api.get('/contacts/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

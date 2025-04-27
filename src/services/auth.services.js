import { authApi, handleApiError } from "@/utils/api";

export const userSignUp = async (data) => {
    try {
        const response = await authApi.post('/auth/sign-up', data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const userSignIn = async (data) => {
    try {
        const response = await authApi.post('/auth/sign-in', data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const userSignOut = async () => {
    try {
        const response = await authApi.post('/auth/sign-out');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
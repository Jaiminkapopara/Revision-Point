import { api, handleApiError } from "@/utils/api";

export const getAllAcademicPapers = async () => {
    try {
        const response = await api.get('/academic-papers/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveAcademicPapers = async () => {
    try {
        const response = await api.get('/academic-papers/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveAcademicPapersByGroupId = async (data) => {
    try{
        const response = await api.get(`/academic-papers/paper-groups/${data.paperGroupId}/active`) 
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
} 

export const getAcademicPaperById = async (data) => {
    try {
        const response = await api.get(`/academic-papers/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createAcademicPaper = async (data) => {
    try {
        const response = await api.post(`/academic-papers/`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateAcademicPaper = async (data) => {
    try {
        const response = await api.put(`/academic-papers/${data.paperId}`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteAcademicPaper = async (data) => {
    try {
        const response = await api.delete(`/academic-papers/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
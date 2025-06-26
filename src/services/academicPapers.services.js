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
    try {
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

export const getPaperTypeByPaperId = async (data) => {
    try {
        const response = await api.get(`/academic-papers/paper-type/${data.paperId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getFreeActiveAcademicPapersBySchoolId = async (data) => {
    try {
        const response = await api.get(`/academic-papers/free/${data.schoolId}/active`);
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

export const purchaseAcademicPaperByCoin = async (data) => {
    try {
        const response = await api.post(`/academic-papers/purchase/coin`, data.body)
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getUserAcademicPaperAccessByPaperId = async (data) => {
    try {
        const response = await api.get(`/academic-paper-access/${data.paperId}/user`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
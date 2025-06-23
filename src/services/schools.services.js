import { api, handleApiError } from "@/utils/api";

export const getAllSchools = async () => {
    try {
        const response = await api.get('/schools/');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveSchools = async () => {
    try {
        const response = await api.get('/schools/active');
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolById = async (data) => {
    try {
        const response = await api.get(`/schools/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createSchool = async (data) => {
    try {
        const response = await api.post(`/schools/`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSchool = async (data) => {
    try {
        const response = await api.put(`/schools/${data.schoolId}`, data.body, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSchool = async (data) => {
    try {
        const response = await api.delete(`/schools/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

/*--------------------------------------------------*/
/*                    SCHOOL EXAMS                  */
/*--------------------------------------------------*/

export const createSchoolExam = async (data) => {
    try {
        const response = await api.post(`/schools/exam`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSchoolExam = async (data) => {
    try {
        const response = await api.put(`/schools/exam/${data.schoolExamId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolExamById = async (data) => {
    try {
        const response = await api.get(`/schools/exam/${data.schoolExamId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolExamsBySchoolId = async (data) => {
    try {
        const response = await api.get(`/schools/exams/school/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSchoolExam = async (data) => {
    try {
        const response = await api.delete(`/schools/exam/${data.schoolExamId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

/*--------------------------------------------------*/
/*               SCHOOL INTERVIEW TIPS              */
/*--------------------------------------------------*/

export const createSchoolInterviewTip = async (data) => {
    try {
        const response = await api.post(`/schools/interview-tip`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSchoolInterviewTip = async (data) => {
    try {
        const response = await api.put(`/schools/interview-tip/${data.schoolInterviewTipId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolInterviewTipById = async (data) => {
    try {
        const response = await api.get(`/schools/interview-tip/${data.schoolInterviewTipId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolInterviewTipsBySchoolId = async (data) => {
    try {
        const response = await api.get(`/schools/interview-tips/school/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSchoolInterviewTip = async (data) => {
    try {
        const response = await api.delete(`/schools/interview-tip/${data.schoolInterviewTipId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

/*--------------------------------------------------*/
/*                   SCHOOL FAQ                     */
/*--------------------------------------------------*/

export const createSchoolFaq = async (data) => {
    try {
        const response = await api.post(`/schools/faq`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateSchoolFaq = async (data) => {
    try {
        const response = await api.put(`/schools/faq/${data.schoolFaqId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolFaqById = async (data) => {
    try {
        const response = await api.get(`/schools/faq/${data.schoolFaqId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getSchoolFaqsBySchoolId = async (data) => {
    try {
        const response = await api.get(`/schools/faqs/school/${data.schoolId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteSchoolFaq = async (data) => {
    try {
        const response = await api.delete(`/schools/faq/${data.schoolFaqId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
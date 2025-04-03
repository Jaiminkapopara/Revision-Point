import { api, handleApiError } from "@/utils/api";

export const getAllQuestionTopics = async (data) => {
    try {
        const response = await api.get(`/question-topics`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getActiveQuestionTopics = async (data) => {
    try {
        const response = await api.get(`/question-topics/active`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const getQuestionTopicById = async (data) => {
    try {
        const response = await api.get(`/question-topics/${data.topicId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const createQuestionTopic = async (data) => {
    try {
        const response = await api.post(`/question-topics/`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const updateQuestionTopic = async (data) => {
    try {
        const response = await api.put(`/question-topics/${data.topicId}`, data.body);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}

export const deleteQuestionTopic = async (data) => {
    try {
        const response = await api.put(`/question-topics/${data.topicId}`);
        return { success: true, data: response.data };
    } catch (error) {
        throw handleApiError(error);
    }
}
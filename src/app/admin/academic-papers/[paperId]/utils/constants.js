export const QUERY_KEYS = {
    QUESTIONS: (paperId) => ['questions', paperId],
    ACTIVE_QUESTIONS: (paperId) => ['activeQuestions', paperId],
    QUESTION_BY_ID: (uniqueId) => ['questions', uniqueId],
    PAPER_TYPE: (paperId) => ['paperType', paperId],
};

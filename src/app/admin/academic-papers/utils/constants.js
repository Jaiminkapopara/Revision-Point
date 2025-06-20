export const QUERY_KEYS = {
    PAPERS: ['papers'],
    PAPER_BY_ID: (uniqueId) => ['paper', uniqueId],
    ACTIVE_PAPERS: ['activePapers'],
    ACTIVE_PAPERS_BY_GROUP_ID: (groupId) => ['activePapersByGroupId', groupId],
    ACADEMIC_PAPER_ACCESS: (paperId) => ['academicPaperAccess', paperId],
    PAPER_TYPE_BY_GROUP_ID: (paperGroupId) => ['paperTypeByGroupId', paperGroupId],
    PAPER_CATEGORIES_BY_CATEGORY_ID: (categoryId) => ['paperCategories', categoryId]
};

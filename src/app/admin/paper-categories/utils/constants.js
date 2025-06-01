export const QUERY_KEYS = {
    PAPER_CATEGORIES: ['paperCategories'],
    PAPER_CATEGORY_BY_ID: (uniqueId) => ['paperCategory', uniqueId],
    ACTIVE_PAPER_CATEGORIES: ['activePaperCategories'],
    PAPER_CATEGORY_BY_PAPER_TYPE: (paperType) => ['paperCategoryByPaperType', paperType]
};

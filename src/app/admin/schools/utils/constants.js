export const QUERY_KEYS = {
    SCHOOLS: ['schools'],
    SCHOOL_BY_ID: (uniqueId) => ['school', uniqueId],
    SCHOOL_EXAMS_BY_SCHOOL_ID: (shoolId) => ['schoolExams', shoolId],
    SCHOOL_TIPS_BY_SCHOOL_ID: (shoolId) => ['schoolTips', shoolId],
    SCHOOL_FAQS_BY_SCHOOL_ID: (shoolId) => ['schoolFAQs', shoolId],
    SCHOOL_ACADEMIC_PAPERS_BY_SCHOOL_ID: (shoolId) => ['schoolAcademicPapers', shoolId],
    ACTIVE_SCHOOLS: ['activeSchools']
};

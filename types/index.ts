export interface JournalResult {
    name: string;
    publisher: string;
    impact_factor: number;
    quartile: string;
    avg_review_days: number;
    frequency: string;
    suitability_score: number;
    scope_explanation: string;
    strategy_tag: string;
    url: string;
    aims: string;
    sample_paper: string;
}

export interface SearchState {
    title: string;
    area: string;
    keywords: string;
    priority: string;
    article_type: string;
}

// Zavistone Intelligence Platform Content Types & Schemas

export type ContentStatus = 'draft' | 'review' | 'approved' | 'published' | 'archived';

export type ContentType =
    | 'Market View'
    | 'Strategic Intelligence'
    | 'Technology Radar'
    | 'Digital Asset Watch'
    | 'Capital Flow'
    | 'AI Intelligence'
    | 'Infrastructure Intelligence'
    | 'Macro Intelligence'
    | 'Daily Intelligence Brief'
    | 'Research Report';

export type SearchIntent = 'Informational' | 'Commercial' | 'Navigational' | 'Research';

export type SourceType = 'Primary' | 'News' | 'Research';

export type FactCheckStatus = 'PENDING' | 'VERIFIED' | 'FAILED';

export interface ContentItem {
    id?: string;
    title: string;
    slug: string;
    category: string;
    sub_category?: string;
    content_type: ContentType | string;
    summary: string;
    body: string;
    author: string;
    published_at: string;
    date?: string;
    updated_at?: string;
    featured_image?: string;
    thumbnail?: string;
    tags?: string[];
    keywords?: string[];
    search_intent?: SearchIntent | string;
    seo_title?: string;
    seo_description?: string;
    canonical_url?: string;
    source_urls?: string[];
    source_type?: SourceType | string;
    fact_check_status?: FactCheckStatus | string;
    freshness_score?: number; // 0 ~ 100
    seo_score?: number; // 0 ~ 100
    opportunity_score?: number; // 0 ~ 100
    status: ContentStatus;
}

export interface ContentPerformance {
    id?: string;
    content_id?: string;
    slug: string;
    impressions: number;
    clicks: number;
    ctr: number;
    avg_position: number;
    users: number;
    sessions: number;
    engagement_rate: number;
    performance_score: number;
    decay_status: 'STABLE' | 'MONITOR' | 'REWRITE_REQUIRED' | 'EXPAND' | 'ARCHIVE';
    last_updated?: string;
}

export interface AutomationLog {
    id?: string;
    timestamp?: string;
    action: string;
    status: 'SUCCESS' | 'WARNING' | 'ERROR';
    content_id?: string;
    slug?: string;
    message: string;
    metadata?: Record<string, unknown>;
}

// Zavistone Signal Engine V1 Types
export type SignalStatus = 'new' | 'reviewed' | 'selected' | 'ignored';

export interface SignalItem {
    id?: string;
    title: string;
    summary: string;
    source_name: string;
    source_url: string;
    source_type: 'Tier 1' | 'Tier 2';
    published_at: string;
    collected_at?: string;
    category: string;
    impact_score: number; // Max 25
    novelty_score: number; // Max 20
    market_score: number; // Max 20
    trend_score: number; // Max 15
    source_score: number; // Max 10
    searfit_score: number; // Max 10
    total_score: number; // Max 100 (80~100 HIGH SIGNAL, 65~79 WATCH, <65 IGNORE)
    status: SignalStatus;
    dedupe_key: string;
}

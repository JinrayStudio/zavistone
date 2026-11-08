-- Zavistone Intelligence & Content Automation OS - Database Schema (Phase 1 & Phase 2 V1)

-- 1. Main Content Items Table (26 required fields)
CREATE TABLE IF NOT EXISTS content_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'Research',
    sub_category VARCHAR(100) DEFAULT '',
    content_type VARCHAR(100) NOT NULL DEFAULT 'Market View', -- 10 Content Types
    summary TEXT DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    author VARCHAR(150) DEFAULT 'Zavistone Research',
    published_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    featured_image TEXT DEFAULT '',
    thumbnail TEXT DEFAULT '',
    tags TEXT[] DEFAULT '{}',
    keywords TEXT[] DEFAULT '{}',
    search_intent VARCHAR(50) DEFAULT 'Informational', -- Informational, Commercial, Navigational, Research
    seo_title VARCHAR(255) DEFAULT '',
    seo_description TEXT DEFAULT '',
    canonical_url TEXT DEFAULT '',
    source_urls TEXT[] DEFAULT '{}',
    source_type VARCHAR(50) DEFAULT 'Primary', -- Primary, News, Research
    fact_check_status VARCHAR(50) DEFAULT 'VERIFIED', -- PENDING, VERIFIED, FAILED
    freshness_score INT DEFAULT 100 CHECK (freshness_score >= 0 AND freshness_score <= 100),
    seo_score INT DEFAULT 90 CHECK (seo_score >= 0 AND seo_score <= 100),
    opportunity_score INT DEFAULT 85 CHECK (opportunity_score >= 0 AND opportunity_score <= 100),
    status VARCHAR(50) NOT NULL DEFAULT 'published' -- draft, review, approved, published, archived
);

-- Indexes for fast querying & workflow filters
CREATE INDEX IF NOT EXISTS idx_content_slug ON content_items(slug);
CREATE INDEX IF NOT EXISTS idx_content_status ON content_items(status);
CREATE INDEX IF NOT EXISTS idx_content_category ON content_items(category);
CREATE INDEX IF NOT EXISTS idx_content_type ON content_items(content_type);
CREATE INDEX IF NOT EXISTS idx_content_published_at ON content_items(published_at DESC);

-- 2. Content Performance Metrics Table
CREATE TABLE IF NOT EXISTS content_performance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID REFERENCES content_items(id) ON DELETE CASCADE,
    slug VARCHAR(255) NOT NULL,
    impressions INT DEFAULT 0,
    clicks INT DEFAULT 0,
    ctr NUMERIC(5, 2) DEFAULT 0.00,
    avg_position NUMERIC(5, 2) DEFAULT 0.00,
    users INT DEFAULT 0,
    sessions INT DEFAULT 0,
    engagement_rate NUMERIC(5, 2) DEFAULT 0.00,
    performance_score INT DEFAULT 80 CHECK (performance_score >= 0 AND performance_score <= 100),
    decay_status VARCHAR(50) DEFAULT 'STABLE', -- STABLE, MONITOR, REWRITE_REQUIRED, EXPAND, ARCHIVE
    last_updated TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_performance_slug ON content_performance(slug);

-- 3. Automation Logs Table
CREATE TABLE IF NOT EXISTS automation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    action VARCHAR(100) NOT NULL, -- Sync, Collection, Generation, FactCheck, SEO, Publishing, AdminAction
    status VARCHAR(50) NOT NULL, -- SUCCESS, WARNING, ERROR
    content_id UUID,
    slug VARCHAR(255),
    message TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_logs_timestamp ON automation_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_logs_status ON automation_logs(status);

-- 4. Signal Items Table (Zavistone Signal Engine V1)
CREATE TABLE IF NOT EXISTS signal_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    summary TEXT DEFAULT '',
    source_name VARCHAR(150) NOT NULL,
    source_url TEXT UNIQUE NOT NULL,
    source_type VARCHAR(50) DEFAULT 'Tier 1', -- Tier 1, Tier 2
    published_at TIMESTAMPTZ DEFAULT NOW(),
    collected_at TIMESTAMPTZ DEFAULT NOW(),
    category VARCHAR(100) DEFAULT 'AI & Technology',
    impact_score INT DEFAULT 0 CHECK (impact_score >= 0 AND impact_score <= 25),
    novelty_score INT DEFAULT 0 CHECK (novelty_score >= 0 AND novelty_score <= 20),
    market_score INT DEFAULT 0 CHECK (market_score >= 0 AND market_score <= 20),
    trend_score INT DEFAULT 0 CHECK (trend_score >= 0 AND trend_score <= 15),
    source_score INT DEFAULT 0 CHECK (source_score >= 0 AND source_score <= 10),
    searfit_score INT DEFAULT 0 CHECK (searfit_score >= 0 AND searfit_score <= 10),
    total_score INT DEFAULT 0 CHECK (total_score >= 0 AND total_score <= 100),
    status VARCHAR(50) DEFAULT 'new', -- new, reviewed, selected, ignored
    dedupe_key VARCHAR(255) UNIQUE NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_signal_total_score ON signal_items(total_score DESC);
CREATE INDEX IF NOT EXISTS idx_signal_status ON signal_items(status);
CREATE INDEX IF NOT EXISTS idx_signal_collected_at ON signal_items(collected_at DESC);

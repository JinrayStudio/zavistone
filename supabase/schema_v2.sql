-- ZAVISTONE GLOBAL PLATFORM - Database Schema v2.0 (Master Spec v1.0)
-- Compatible with PostgreSQL / Supabase

-- 1. Site & Design & SEO & AdSense Settings (Single-row or key-value config)
CREATE TABLE IF NOT EXISTS site_settings (
    key VARCHAR(100) PRIMARY KEY,
    value JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Modular Page Blocks (CMS Core)
CREATE TABLE IF NOT EXISTS page_blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page_id VARCHAR(100) NOT NULL DEFAULT 'home',
    block_type VARCHAR(60) NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    grid_span VARCHAR(30) NOT NULL DEFAULT 'full', -- small, medium, large, wide, tall, full
    visible BOOLEAN NOT NULL DEFAULT true,
    status VARCHAR(30) NOT NULL DEFAULT 'published', -- draft, published, scheduled
    scheduled_at TIMESTAMPTZ,
    title_en TEXT DEFAULT '',
    title_ko TEXT DEFAULT '',
    subtitle_en TEXT DEFAULT '',
    subtitle_ko TEXT DEFAULT '',
    body_en TEXT DEFAULT '',
    body_ko TEXT DEFAULT '',
    cta_label_en VARCHAR(120) DEFAULT '',
    cta_label_ko VARCHAR(120) DEFAULT '',
    cta_href VARCHAR(255) DEFAULT '',
    secondary_cta_label_en VARCHAR(120) DEFAULT '',
    secondary_cta_label_ko VARCHAR(120) DEFAULT '',
    secondary_cta_href VARCHAR(255) DEFAULT '',
    media_url TEXT DEFAULT '',
    style_settings JSONB NOT NULL DEFAULT '{}'::jsonb,
    responsive_settings JSONB NOT NULL DEFAULT '{}'::jsonb,
    data JSONB NOT NULL DEFAULT '{}'::jsonb,
    revision INT NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_blocks_page_order ON page_blocks(page_id, sort_order);

-- 3. Block Revisions (Version History & Restore)
CREATE TABLE IF NOT EXISTS block_revisions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page_id VARCHAR(100) NOT NULL,
    snapshot JSONB NOT NULL,
    note TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Articles (Intelligence & Without Borders & Insights)
CREATE TABLE IF NOT EXISTS articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    section VARCHAR(50) NOT NULL DEFAULT 'intelligence', -- intelligence, without-borders
    category VARCHAR(100) NOT NULL DEFAULT 'Global Markets',
    tags TEXT[] DEFAULT '{}',
    title_en VARCHAR(500) NOT NULL,
    title_ko VARCHAR(500) DEFAULT '',
    summary_en TEXT DEFAULT '',
    summary_ko TEXT DEFAULT '',
    body_en TEXT NOT NULL DEFAULT '',
    body_ko TEXT DEFAULT '',
    featured_image TEXT DEFAULT '',
    author VARCHAR(150) DEFAULT 'ZAVISTONE Research',
    source_name VARCHAR(200) DEFAULT '',
    source_url TEXT DEFAULT '',
    verification_status VARCHAR(50) DEFAULT 'VERIFIED', -- VERIFIED, REVIEWING, DRAFT
    status VARCHAR(30) NOT NULL DEFAULT 'published', -- draft, scheduled, private, published
    scheduled_at TIMESTAMPTZ,
    seo_title VARCHAR(255) DEFAULT '',
    seo_description TEXT DEFAULT '',
    published_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_articles_section_status ON articles(section, status, published_at DESC);

-- 5. Opportunities (Global Opportunity Radar & Reports)
CREATE TABLE IF NOT EXISTS opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    title_en VARCHAR(400) NOT NULL,
    title_ko VARCHAR(400) DEFAULT '',
    industry VARCHAR(120) NOT NULL,
    country VARCHAR(120) NOT NULL,
    summary_en TEXT NOT NULL DEFAULT '',
    summary_ko TEXT DEFAULT '',
    source_name VARCHAR(200) DEFAULT '',
    source_url TEXT DEFAULT '',
    evaluation_status VARCHAR(50) DEFAULT 'RESEARCHING', -- VALIDATED, RESEARCHING, CANDIDATE, ARCHIVED
    score_market_demand INT DEFAULT 0 CHECK (score_market_demand BETWEEN 0 AND 25),
    score_growth_potential INT DEFAULT 0 CHECK (score_growth_potential BETWEEN 0 AND 20),
    score_monetization INT DEFAULT 0 CHECK (score_monetization BETWEEN 0 AND 20),
    score_entry_feasibility INT DEFAULT 0 CHECK (score_entry_feasibility BETWEEN 0 AND 15),
    score_competitive_position INT DEFAULT 0 CHECK (score_competitive_position BETWEEN 0 AND 10),
    score_evidence_quality INT DEFAULT 0 CHECK (score_evidence_quality BETWEEN 0 AND 10),
    total_score INT DEFAULT 0 CHECK (total_score BETWEEN 0 AND 100),
    visible BOOLEAN NOT NULL DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Ventures Portfolio
CREATE TABLE IF NOT EXISTS ventures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(120) NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'Active', -- Active, In Development, Research, Archived
    tagline_en TEXT DEFAULT '',
    tagline_ko TEXT DEFAULT '',
    description_en TEXT DEFAULT '',
    description_ko TEXT DEFAULT '',
    website_url TEXT DEFAULT '',
    featured_image TEXT DEFAULT '',
    sort_order INT DEFAULT 0,
    visible BOOLEAN NOT NULL DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Business Services & Pricing
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(120) UNIQUE NOT NULL,
    name_en VARCHAR(200) NOT NULL,
    name_ko VARCHAR(200) DEFAULT '',
    description_en TEXT DEFAULT '',
    description_ko TEXT DEFAULT '',
    price_display VARCHAR(120) DEFAULT '',
    currency VARCHAR(10) DEFAULT 'KRW',
    delivery_period VARCHAR(100) DEFAULT '',
    deliverables_en TEXT[] DEFAULT '{}',
    deliverables_ko TEXT[] DEFAULT '{}',
    active BOOLEAN NOT NULL DEFAULT false, -- Disabled until admin activates
    sort_order INT DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Customer Inquiries & Leads
CREATE TABLE IF NOT EXISTS contact_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    company VARCHAR(200) DEFAULT '',
    email VARCHAR(200) NOT NULL,
    country VARCHAR(100) DEFAULT '',
    inquiry_type VARCHAR(80) NOT NULL,
    message TEXT NOT NULL,
    consent BOOLEAN NOT NULL DEFAULT false,
    status VARCHAR(40) NOT NULL DEFAULT 'New', -- New, Reviewing, Contacted, Proposal Sent, Completed, Closed
    admin_notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    locale VARCHAR(10) DEFAULT 'en',
    consent BOOLEAN NOT NULL DEFAULT true,
    status VARCHAR(30) NOT NULL DEFAULT 'active', -- active, unsubscribed
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Media Library
CREATE TABLE IF NOT EXISTS media_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    filename VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    size_bytes INT DEFAULT 0,
    folder VARCHAR(100) DEFAULT 'general',
    alt_text TEXT DEFAULT '',
    caption TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Intelligence Sources (Global Signal Radar)
CREATE TABLE IF NOT EXISTS intelligence_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    url TEXT UNIQUE NOT NULL,
    source_type VARCHAR(40) DEFAULT 'RSS', -- RSS, API, Government, International, Corporate
    trust_level VARCHAR(20) DEFAULT 'Tier 1', -- Tier 1, Tier 2
    category VARCHAR(100) DEFAULT 'Global Markets',
    country VARCHAR(80) DEFAULT 'Global',
    language VARCHAR(20) DEFAULT 'en',
    active BOOLEAN NOT NULL DEFAULT true,
    last_collected_at TIMESTAMPTZ,
    error_status TEXT DEFAULT ''
);

-- 12. Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor VARCHAR(100) DEFAULT 'admin',
    action VARCHAR(120) NOT NULL,
    target VARCHAR(200) DEFAULT '',
    details TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

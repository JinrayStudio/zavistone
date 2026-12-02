export type Locale = 'en' | 'ko';

export type BlockType =
  | 'hero'
  | 'banner'
  | 'heading'
  | 'rich_text'
  | 'text_image'
  | 'image_gallery'
  | 'video'
  | 'opportunity_radar'
  | 'strategic_divisions'
  | 'intelligence_feed'
  | 'article_grid'
  | 'featured_article'
  | 'market_data'
  | 'statistics'
  | 'without_borders'
  | 'service_grid'
  | 'pricing'
  | 'venture_grid'
  | 'partner'
  | 'newsletter'
  | 'contact_cta'
  | 'adsense'
  | 'spacer'
  | 'divider'
  | 'footer';

export type GridSpan = 'small' | 'medium' | 'large' | 'wide' | 'tall' | 'full';
export type PublicationStatus = 'draft' | 'published' | 'scheduled' | 'private';

export interface BlockStyleSettings {
  backgroundColor?: string;
  textColor?: string;
  paddingY?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'center' | 'right';
}

export interface PageBlock {
  id: string;
  page_id: string;
  block_type: BlockType;
  sort_order: number;
  grid_span: GridSpan;
  visible: boolean;
  status: PublicationStatus;
  scheduled_at?: string;
  title_en: string;
  title_ko: string;
  subtitle_en: string;
  subtitle_ko: string;
  body_en: string;
  body_ko: string;
  cta_label_en?: string;
  cta_label_ko?: string;
  cta_href?: string;
  secondary_cta_label_en?: string;
  secondary_cta_label_ko?: string;
  secondary_cta_href?: string;
  media_url?: string;
  style_settings: BlockStyleSettings;
  data?: Record<string, unknown>;
  revision: number;
  created_at: string;
  updated_at: string;
}

export interface BlockRevision {
  id: string;
  page_id: string;
  snapshot: PageBlock[];
  note: string;
  created_at: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  section: 'intelligence' | 'without-borders';
  category: string;
  tags: string[];
  title_en: string;
  title_ko: string;
  summary_en: string;
  summary_ko: string;
  body_en: string;
  body_ko: string;
  featured_image: string;
  author: string;
  source_name: string;
  source_url: string;
  verification_status: 'VERIFIED' | 'REVIEWING' | 'DRAFT';
  status: PublicationStatus;
  scheduled_at?: string;
  seo_title: string;
  seo_description: string;
  published_at: string;
  updated_at: string;
}

export interface OpportunityItem {
  id: string;
  slug: string;
  title_en: string;
  title_ko: string;
  industry: string;
  country: string;
  summary_en: string;
  summary_ko: string;
  source_name: string;
  source_url: string;
  evaluation_status: 'VALIDATED' | 'RESEARCHING' | 'CANDIDATE' | 'ARCHIVED';
  score_market_demand: number; // max 25
  score_growth_potential: number; // max 20
  score_monetization: number; // max 20
  score_entry_feasibility: number; // max 15
  score_competitive_position: number; // max 10
  score_evidence_quality: number; // max 10
  total_score: number; // max 100
  visible: boolean;
  updated_at: string;
}

export interface VentureItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: 'Active' | 'In Development' | 'Research' | 'Archived';
  tagline_en: string;
  tagline_ko: string;
  description_en: string;
  description_ko: string;
  website_url: string;
  featured_image: string;
  sort_order: number;
  visible: boolean;
  updated_at: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  name_en: string;
  name_ko: string;
  description_en: string;
  description_ko: string;
  price_display: string;
  currency: string;
  delivery_period: string;
  deliverables_en: string[];
  deliverables_ko: string[];
  active: boolean;
  sort_order: number;
  updated_at: string;
}

export type InquiryStatus =
  | 'New'
  | 'Reviewing'
  | 'Contacted'
  | 'Proposal Sent'
  | 'Completed'
  | 'Closed';

export interface ContactInquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  country: string;
  inquiry_type: string;
  message: string;
  consent: boolean;
  status: InquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  locale: Locale;
  consent: boolean;
  status: 'active' | 'unsubscribed';
  created_at: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  folder: string;
  alt_text: string;
  caption: string;
  created_at: string;
}

export interface IntelligenceSource {
  id: string;
  name: string;
  url: string;
  source_type: 'RSS' | 'API' | 'Government' | 'International' | 'Corporate';
  trust_level: 'Tier 1' | 'Tier 2';
  category: string;
  country: string;
  language: string;
  active: boolean;
  last_collected_at?: string;
  error_status?: string;
}

export interface AdSensePlacement {
  id: string;
  name: string;
  page: 'home' | 'intelligence' | 'without-borders' | 'opportunity' | 'ventures';
  position: string;
  slot_id: string;
  format: 'auto' | 'horizontal' | 'rectangle' | 'vertical';
  enabled: boolean;
}

export interface AdSenseConfig {
  enabled: boolean;
  publisher_id: string;
  auto_ads: boolean;
  ads_txt_content: string;
  placements: AdSensePlacement[];
}

export interface DesignSettings {
  primaryColor: string;
  secondaryColor: string;
  lightBgColor: string;
  accentColor: string;
  neutralColor: string;
  defaultLocale: Locale;
}

export interface SeoSettings {
  siteTitle: string;
  siteDescription: string;
  ogImage: string;
  twitterHandle: string;
}

export interface MenuItemConfig {
  id: string;
  label_en: string;
  label_ko: string;
  href: string;
  visible: boolean;
  sort_order: number;
}

export interface SiteSettings {
  brandName: string;
  positioning: string;
  slogan_en: string;
  slogan_ko: string;
  mission_en: string;
  mission_ko: string;
  design: DesignSettings;
  seo: SeoSettings;
  adsense: AdSenseConfig;
  menus: MenuItemConfig[];
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  details: string;
  created_at: string;
}

import crypto from 'crypto';
import { SignalItem, SignalStatus } from './types/content';
import { getSupabaseClient, isSupabaseConfigured } from './supabase';
import { logAutomation } from './logger';

export interface FeedSource {
    name: string;
    url: string;
    type: 'Tier 1' | 'Tier 2';
    category: string;
}

// Reliable 12 V1 Sources
export const V1_SOURCES: FeedSource[] = [
    // Tier 1 (Official / Government / Key Labs)
    { name: 'SEC EDGAR Releases', url: 'https://www.sec.gov/news/pressreleases.rss', type: 'Tier 1', category: 'Regulation & Policy' },
    { name: 'Federal Reserve News', url: 'https://www.federalreserve.gov/feeds/press_all.xml', type: 'Tier 1', category: 'Macro Economy' },
    { name: 'MIT Technology Review', url: 'https://www.technologyreview.com/feed/', type: 'Tier 1', category: 'AI & Semiconductors' },
    { name: 'ArXiv AI Research', url: 'http://export.arxiv.org/rss/cs.AI', type: 'Tier 1', category: 'AI & Technology' },
    { name: 'OpenAI News', url: 'https://openai.com/news/rss.xml', type: 'Tier 1', category: 'AI & Compute' },

    // Tier 2 (Reputable Financial & Tech Media)
    { name: 'TechCrunch AI', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', type: 'Tier 2', category: 'AI & Startups' },
    { name: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/', type: 'Tier 2', category: 'Digital Assets & RWA' },
    { name: 'Cointelegraph', url: 'https://cointelegraph.com/rss', type: 'Tier 2', category: 'Digital Assets & Macro' },
    { name: 'VentureBeat AI', url: 'https://feeds.feedburner.com/venturebeat/SdfU', type: 'Tier 2', category: 'AI Infrastructure' },
    { name: 'Hacker News AI', url: 'https://hnrss.org/newest?q=AI+OR+LLM+OR+GPU', type: 'Tier 2', category: 'Technology Trends' },
];

// Fallback in-memory store for signals when DB is unconfigured
const memorySignalStore: SignalItem[] = [];

// Helper: Normalize title to create dedupe_key
export function createDedupeKey(title: string, sourceName: string): string {
    const cleanTitle = title.toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanSource = sourceName.toLowerCase().replace(/[^a-z0-9]/g, '');
    return crypto.createHash('md5').update(`${cleanTitle}-${cleanSource}`).digest('hex');
}

// 100-Point Scoring Engine
export function calculateSignalScore(
    title: string,
    summary: string,
    sourceType: 'Tier 1' | 'Tier 2',
    publishedAt: string
): {
    impact_score: number;
    novelty_score: number;
    market_score: number;
    trend_score: number;
    source_score: number;
    searfit_score: number;
    total_score: number;
} {
    const text = `${title} ${summary}`.toLowerCase();

    // 1. Source Quality (Max 10)
    const source_score = sourceType === 'Tier 1' ? 10 : 7;

    // 2. Impact Score (Max 25)
    let impact_score = 12;
    if (/(breakthrough|billion|trillion|executive order|fed|sec|acquisition|merger|blackwell|nvidia|policy|ban|regulation)/i.test(text)) {
        impact_score += 8;
    }
    if (/(sovereign|standard|infrastructure|model|chip|tsmc)/i.test(text)) {
        impact_score += 5;
    }
    impact_score = Math.min(25, impact_score);

    // 3. Novelty Score (Max 20)
    let novelty_score = 15;
    const pubDate = new Date(publishedAt).getTime();
    const now = Date.now();
    const hoursAgo = (now - pubDate) / (1000 * 60 * 60);

    if (hoursAgo <= 12) novelty_score += 5;
    else if (hoursAgo <= 24) novelty_score += 3;
    else if (hoursAgo > 72) novelty_score -= 5;
    novelty_score = Math.max(5, Math.min(20, novelty_score));

    // 4. Market Relevance (Max 20)
    let market_score = 10;
    if (/(ai|compute|gpu|data center|bitcoin|rwa|stablecoin|inflation|interest rate|yield|liquidity)/i.test(text)) {
        market_score += 6;
    }
    if (/(zavistone|capital|asset|institutional|fund|portfolio)/i.test(text)) {
        market_score += 4;
    }
    market_score = Math.min(20, market_score);

    // 5. Trend Momentum (Max 15)
    let trend_score = 10;
    if (/(claude|gemini|gpt-5|blackwell|quantum|agent|autonomous|robotics)/i.test(text)) {
        trend_score += 5;
    }
    trend_score = Math.min(15, trend_score);

    // 6. Searfit Potential (Max 10)
    let searfit_score = 5;
    if (/(consumer|business|how to|why|guide|lifestyle|productivity|app|fitness)/i.test(text)) {
        searfit_score += 5;
    }
    searfit_score = Math.min(10, searfit_score);

    const total_score = impact_score + novelty_score + market_score + trend_score + source_score + searfit_score;

    return {
        impact_score,
        novelty_score,
        market_score,
        trend_score,
        source_score,
        searfit_score,
        total_score: Math.min(100, Math.max(0, total_score)),
    };
}

// Simple RSS Item Parser
function parseRSSFeed(xmlText: string, source: FeedSource): SignalItem[] {
    const items: SignalItem[] = [];
    const itemRegex = /<item[\s\S]*?>([\s\S]*?)<\/item>/gi;
    const entryRegex = /<entry[\s\S]*?>([\s\S]*?)<\/entry>/gi;

    let match;
    const rawMatches: string[] = [];

    while ((match = itemRegex.exec(xmlText)) !== null) {
        rawMatches.push(match[1]);
    }
    if (rawMatches.length === 0) {
        while ((match = entryRegex.exec(xmlText)) !== null) {
            rawMatches.push(match[1]);
        }
    }

    for (const raw of rawMatches.slice(0, 10)) { // Up to 10 items per source
        const titleMatch = raw.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i);
        const linkMatch = raw.match(/<link[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i) || raw.match(/href=["'](.*?)["']/i);
        const descMatch = raw.match(/<(?:description|summary)>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/(?:description|summary)>/i);
        const pubMatch = raw.match(/<(?:pubDate|published|updated)>(.*?)<\/(?:pubDate|published|updated)>/i);

        if (!titleMatch || !linkMatch) continue;

        const title = titleMatch[1].replace(/<[^>]+>/g, '').trim();
        let link = linkMatch[1].trim();
        if (link.startsWith('href=')) link = link.replace(/href=["']?|["']/g, '');

        const summary = descMatch ? descMatch[1].replace(/<[^>]+>/g, '').trim().substring(0, 300) : title;
        const pubDateStr = pubMatch ? pubMatch[1].trim() : new Date().toISOString();

        const dedupe_key = createDedupeKey(title, source.name);
        const scores = calculateSignalScore(title, summary, source.type, pubDateStr);

        items.push({
            title,
            summary: summary || title,
            source_name: source.name,
            source_url: link,
            source_type: source.type,
            published_at: new Date(pubDateStr).toISOString(),
            collected_at: new Date().toISOString(),
            category: source.category,
            status: 'new',
            dedupe_key,
            ...scores,
        });
    }

    return items;
}

// Execute Daily Signal Scan
export async function runSignalScan(): Promise<{
    collectedCount: number;
    newSignalsCount: number;
    topSignals: SignalItem[];
}> {
    const collected: SignalItem[] = [];

    for (const source of V1_SOURCES) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 4000); // 4s timeout

            const res = await fetch(source.url, {
                headers: { 'User-Agent': 'ZavistoneIntelligenceBot/1.0' },
                signal: controller.signal,
            });
            clearTimeout(timeoutId);

            if (res.ok) {
                const xmlText = await res.text();
                const feedItems = parseRSSFeed(xmlText, source);
                collected.push(...feedItems);
            }
        } catch {
            // Safe timeout / fetch skip
        }
    }

    // Deduplication by dedupe_key
    const uniqueMap = new Map<string, SignalItem>();
    collected.forEach((item) => {
        if (!uniqueMap.has(item.dedupe_key)) {
            uniqueMap.set(item.dedupe_key, item);
        }
    });

    const uniqueSignals = Array.from(uniqueMap.values()).sort((a, b) => b.total_score - a.total_score);

    // Save to Supabase DB or Memory
    let newSignalsCount = 0;
    const client = getSupabaseClient();

    if (client && isSupabaseConfigured()) {
        for (const item of uniqueSignals) {
            const { error } = await client.from('signal_items').upsert(item, { onConflict: 'dedupe_key' });
            if (!error) newSignalsCount++;
        }
    } else {
        // In-memory fallback persistence
        uniqueSignals.forEach((item) => {
            if (!memorySignalStore.some((existing) => existing.dedupe_key === item.dedupe_key)) {
                memorySignalStore.push(item);
                newSignalsCount++;
            }
        });
    }

    await logAutomation(
        'SIGNAL_SCAN',
        'SUCCESS',
        `Collected ${collected.length} raw items, normalized ${uniqueSignals.length} signals (${newSignalsCount} new).`
    );

    return {
        collectedCount: collected.length,
        newSignalsCount: uniqueSignals.length,
        topSignals: uniqueSignals.slice(0, 5),
    };
}

// Fetch Signals (with status filter)
export async function getSignals(statusFilter?: SignalStatus, limit: number = 50): Promise<SignalItem[]> {
    const client = getSupabaseClient();

    if (client && isSupabaseConfigured()) {
        try {
            let query = client.from('signal_items').select('*').order('total_score', { ascending: false }).limit(limit);
            if (statusFilter) {
                query = query.eq('status', statusFilter);
            }
            const { data, error } = await query;
            if (!error && data) return data as SignalItem[];
        } catch {
            // Fallback to memory store
        }
    }

    // Fallback in-memory filter
    let list = [...memorySignalStore];
    if (statusFilter) {
        list = list.filter((s) => s.status === statusFilter);
    }
    return list.sort((a, b) => b.total_score - a.total_score).slice(0, limit);
}

// Update Signal Status
export async function updateSignalStatus(dedupeKey: string, status: SignalStatus): Promise<boolean> {
    const client = getSupabaseClient();

    if (client && isSupabaseConfigured()) {
        try {
            const { error } = await client.from('signal_items').update({ status }).eq('dedupe_key', dedupeKey);
            return !error;
        } catch {
            // Fallback
        }
    }

    const item = memorySignalStore.find((s) => s.dedupe_key === dedupeKey);
    if (item) {
        item.status = status;
        return true;
    }
    return false;
}

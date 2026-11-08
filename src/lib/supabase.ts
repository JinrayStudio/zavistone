import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ContentItem, ContentStatus, AutomationLog } from './types/content';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const isSupabaseConfigured = (): boolean => {
    return Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http'));
};

let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
    if (!isSupabaseConfigured()) {
        return null;
    }
    if (!supabaseInstance) {
        supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
    }
    return supabaseInstance;
}

// Fetch Content Item metadata from Supabase with safe fallback
export async function getSupabaseContentBySlug(slug: string): Promise<Partial<ContentItem> | null> {
    const client = getSupabaseClient();
    if (!client) return null;

    try {
        const { data, error } = await client
            .from('content_items')
            .select('*')
            .eq('slug', slug)
            .single();

        if (error || !data) return null;
        return data as Partial<ContentItem>;
    } catch {
        return null;
    }
}

// Upsert Content Item to Supabase
export async function upsertSupabaseContent(content: Partial<ContentItem>): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
        const { error } = await client
            .from('content_items')
            .upsert(content, { onConflict: 'slug' });

        if (error) {
            console.warn('[Supabase Upsert Warning]', error.message);
            return false;
        }
        return true;
    } catch (err) {
        console.warn('[Supabase Upsert Error]', err);
        return false;
    }
}

// Update Content Status (workflow)
export async function updateSupabaseContentStatus(slug: string, status: ContentStatus): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
        const { error } = await client
            .from('content_items')
            .update({ status, updated_at: new Date().toISOString() })
            .eq('slug', slug);

        return !error;
    } catch {
        return false;
    }
}

// Save automation log to Supabase
export async function saveSupabaseLog(log: AutomationLog): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
        const { error } = await client.from('automation_logs').insert([log]);
        return !error;
    } catch {
        return false;
    }
}

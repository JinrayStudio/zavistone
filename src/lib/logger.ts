import { saveSupabaseLog, getSupabaseClient } from './supabase';
import { AutomationLog } from './types/content';

const recentLogs: AutomationLog[] = [];

export async function logAutomation(
    action: string,
    status: 'SUCCESS' | 'WARNING' | 'ERROR',
    message: string,
    slug?: string,
    metadata?: Record<string, unknown>
): Promise<void> {
    const logItem: AutomationLog = {
        action,
        status,
        message,
        slug,
        metadata,
        timestamp: new Date().toISOString(),
    };

    recentLogs.unshift(logItem);
    if (recentLogs.length > 100) recentLogs.pop();

    console.log(`[${logItem.status}] [${logItem.action}] ${message}`, slug ? `(${slug})` : '');

    // Non-blocking log save to Supabase
    saveSupabaseLog(logItem).catch(() => {
        // Silent catch for logger
    });
}

export async function getAutomationLogs(): Promise<AutomationLog[]> {
    const client = getSupabaseClient();
    if (client) {
        try {
            const { data, error } = await client
                .from('automation_logs')
                .select('*')
                .order('timestamp', { ascending: false })
                .limit(50);
            if (!error && data) {
                return data as AutomationLog[];
            }
        } catch {
            // fallback to recentLogs
        }
    }
    return recentLogs;
}

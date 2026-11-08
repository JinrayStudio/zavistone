import { saveSupabaseLog } from './supabase';
import { AutomationLog } from './types/content';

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

    console.log(`[${logItem.status}] [${logItem.action}] ${message}`, slug ? `(${slug})` : '');

    // Non-blocking log save to Supabase
    saveSupabaseLog(logItem).catch(() => {
        // Silent catch for logger
    });
}

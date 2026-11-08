import { NextRequest } from 'next/server';
import { ContentStatus } from './types/content';
import { updateSupabaseContentStatus } from './supabase';
import { logAutomation } from './logger';

import crypto from 'crypto';

// Password-based authentication (Must be set via ADMIN_PASSWORD env var)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SESSION_COOKIE = 'admin_session';

function computeHmacSignature(timestampStr: string): string {
    return crypto
        .createHmac('sha256', ADMIN_PASSWORD)
        .update(timestampStr)
        .digest('hex');
}

export async function verifyAuth(request: NextRequest): Promise<boolean> {
    if (!ADMIN_PASSWORD) return false;
    const session = request.cookies.get(SESSION_COOKIE);
    if (!session || !session.value) return false;

    try {
        const parts = session.value.split('.');
        if (parts.length !== 2) return false;

        const [timestampStr, signature] = parts;
        const sessionTime = parseInt(timestampStr, 10);
        if (isNaN(sessionTime)) return false;

        const now = Date.now();
        // Session valid for 24 hours, rejecting future timestamps (> 1 min drift)
        if (now - sessionTime > 24 * 60 * 60 * 1000 || sessionTime > now + 60000) {
            return false;
        }

        const expectedSignature = computeHmacSignature(timestampStr);

        const sigBuffer = Buffer.from(signature, 'utf8');
        const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

        if (sigBuffer.length !== expectedBuffer.length) return false;
        return crypto.timingSafeEqual(sigBuffer, expectedBuffer);
    } catch {
        return false;
    }
}

export function createSession(): string {
    if (!ADMIN_PASSWORD) throw new Error('ADMIN_PASSWORD environment variable is not configured');
    const timestampStr = Date.now().toString();
    const signature = computeHmacSignature(timestampStr);
    return `${timestampStr}.${signature}`;
}

export function getSessionCookie(token: string) {
    return {
        name: SESSION_COOKIE,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax' as const,
        maxAge: 24 * 60 * 60, // 24 hours
        path: '/',
    };
}

// GitHub API helpers
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_REPO = process.env.GITHUB_REPO; // format: owner/repo
const CONTENT_PATH = 'content/market-views';

interface GitHubFile {
    name: string;
    path: string;
    sha: string;
    content?: string;
}

export async function getGitHubFiles(): Promise<GitHubFile[]> {
    if (!GITHUB_TOKEN || !GITHUB_REPO) {
        throw new Error('GitHub credentials not configured');
    }

    const response = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${CONTENT_PATH}`,
        {
            headers: {
                Authorization: `Bearer ${GITHUB_TOKEN}`,
                Accept: 'application/vnd.github.v3+json',
            },
            cache: 'no-store',
        }
    );

    if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
    }

    const files = await response.json();
    return files.filter((f: GitHubFile) => f.name.endsWith('.mdx') || f.name.endsWith('.md'));
}

export async function getGitHubFile(slug: string): Promise<{ content: string; sha: string } | null> {
    if (!GITHUB_TOKEN || !GITHUB_REPO) {
        throw new Error('GitHub credentials not configured');
    }

    const extensions = ['.mdx', '.md'];

    for (const ext of extensions) {
        const response = await fetch(
            `https://api.github.com/repos/${GITHUB_REPO}/contents/${CONTENT_PATH}/${slug}${ext}`,
            {
                headers: {
                    Authorization: `Bearer ${GITHUB_TOKEN}`,
                    Accept: 'application/vnd.github.v3+json',
                },
                cache: 'no-store',
            }
        );

        if (response.ok) {
            const data = await response.json();
            const content = Buffer.from(data.content, 'base64').toString('utf-8');
            return { content, sha: data.sha };
        }
    }

    return null;
}

export async function createGitHubFile(slug: string, content: string): Promise<void> {
    if (!GITHUB_TOKEN || !GITHUB_REPO) {
        throw new Error('GitHub credentials not configured');
    }

    const response = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${CONTENT_PATH}/${slug}.mdx`,
        {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${GITHUB_TOKEN}`,
                Accept: 'application/vnd.github.v3+json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: `Add post: ${slug}`,
                content: Buffer.from(content).toString('base64'),
            }),
        }
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(`GitHub API error: ${error.message}`);
    }

    await logAutomation('ADMIN_CREATE_POST', 'SUCCESS', `Created post ${slug} on GitHub repo`, slug);
}

export async function updateGitHubFile(slug: string, content: string, sha: string): Promise<void> {
    if (!GITHUB_TOKEN || !GITHUB_REPO) {
        throw new Error('GitHub credentials not configured');
    }

    const response = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${CONTENT_PATH}/${slug}.mdx`,
        {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${GITHUB_TOKEN}`,
                Accept: 'application/vnd.github.v3+json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: `Update post: ${slug}`,
                content: Buffer.from(content).toString('base64'),
                sha,
            }),
        }
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(`GitHub API error: ${error.message}`);
    }

    await logAutomation('ADMIN_UPDATE_POST', 'SUCCESS', `Updated post ${slug} on GitHub repo`, slug);
}

export async function deleteGitHubFile(slug: string, sha: string): Promise<void> {
    if (!GITHUB_TOKEN || !GITHUB_REPO) {
        throw new Error('GitHub credentials not configured');
    }

    const extensions = ['.mdx', '.md'];

    for (const ext of extensions) {
        const response = await fetch(
            `https://api.github.com/repos/${GITHUB_REPO}/contents/${CONTENT_PATH}/${slug}${ext}`,
            {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${GITHUB_TOKEN}`,
                    Accept: 'application/vnd.github.v3+json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: `Delete post: ${slug}`,
                    sha,
                }),
            }
        );

        if (response.ok) {
            await logAutomation('ADMIN_DELETE_POST', 'SUCCESS', `Deleted post ${slug} on GitHub repo`, slug);
            return;
        }
    }

    throw new Error('Failed to delete file');
}

// Update Content Workflow Status
export async function setContentWorkflowStatus(slug: string, status: ContentStatus): Promise<boolean> {
    const success = await updateSupabaseContentStatus(slug, status);
    await logAutomation('WORKFLOW_STATUS_UPDATE', success ? 'SUCCESS' : 'WARNING', `Updated status to ${status}`, slug);
    return success;
}

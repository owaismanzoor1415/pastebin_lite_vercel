import { getRedisClient } from "./redis";
import { nanoid } from "nanoid";

// Paste data structure stored in Redis
export interface StoredPaste {
    content: string;
    createdAt: number; // timestamp in ms
    expiresAt: number | null; // timestamp in ms, null if no TTL
    maxViews: number | null; // null if unlimited
    viewCount: number;
}

// Response structure for API
export interface PasteResponse {
    content: string;
    remaining_views: number | null;
    expires_at: string | null; // ISO 8601 format
}

// Create paste input
export interface CreatePasteInput {
    content: string;
    ttl_seconds?: number;
    max_views?: number;
}

// Generate a unique paste ID
export function generatePasteId(): string {
    return nanoid(10); // 10 character unique ID
}

// Get the paste key for Redis
function getPasteKey(id: string): string {
    return `paste:${id}`;
}

// Get current time, supports TEST_MODE with x-test-now-ms header
export function getCurrentTime(testNowMs?: number): number {
    const isTestMode = process.env.TEST_MODE === "1";

    if (isTestMode && testNowMs !== undefined && !isNaN(testNowMs)) {
        return testNowMs;
    }

    return Date.now();
}

// Create a new paste
export async function createPaste(
    input: CreatePasteInput
): Promise<{ id: string }> {
    const redis = getRedisClient();
    const id = generatePasteId();
    const now = Date.now();

    const paste: StoredPaste = {
        content: input.content,
        createdAt: now,
        expiresAt: input.ttl_seconds ? now + input.ttl_seconds * 1000 : null,
        maxViews: input.max_views ?? null,
        viewCount: 0,
    };

    // Store the paste
    await redis.set(getPasteKey(id), JSON.stringify(paste));

    return { id };
}

// Get a paste by ID (increments view count)
export async function getPaste(
    id: string,
    testNowMs?: number
): Promise<PasteResponse | null> {
    const redis = getRedisClient();
    const key = getPasteKey(id);
    const currentTime = getCurrentTime(testNowMs);

    // Get the paste data
    const data = await redis.get<string>(key);

    if (!data) {
        return null;
    }

    let paste: StoredPaste;
    try {
        paste = typeof data === "string" ? JSON.parse(data) : data;
    } catch {
        return null;
    }

    // Check if paste has expired based on TTL
    if (paste.expiresAt !== null && currentTime >= paste.expiresAt) {
        // Paste has expired, delete it and return null
        await redis.del(key);
        return null;
    }

    // Check if paste has exceeded view limit
    if (paste.maxViews !== null && paste.viewCount >= paste.maxViews) {
        // View limit reached, delete it and return null
        await redis.del(key);
        return null;
    }

    // Increment view count
    paste.viewCount += 1;
    await redis.set(key, JSON.stringify(paste));

    // Calculate remaining views
    const remainingViews =
        paste.maxViews !== null ? paste.maxViews - paste.viewCount : null;

    // If this was the last view, delete the paste
    if (remainingViews !== null && remainingViews <= 0) {
        await redis.del(key);
    }

    return {
        content: paste.content,
        remaining_views: remainingViews,
        expires_at: paste.expiresAt ? new Date(paste.expiresAt).toISOString() : null,
    };
}

// Get paste content without incrementing view count (for checking)
export async function getPasteContent(
    id: string,
    testNowMs?: number
): Promise<string | null> {
    const redis = getRedisClient();
    const key = getPasteKey(id);
    const currentTime = getCurrentTime(testNowMs);

    // Get the paste data
    const data = await redis.get<string>(key);

    if (!data) {
        return null;
    }

    let paste: StoredPaste;
    try {
        paste = typeof data === "string" ? JSON.parse(data) : data;
    } catch {
        return null;
    }

    // Check if paste has expired based on TTL
    if (paste.expiresAt !== null && currentTime >= paste.expiresAt) {
        await redis.del(key);
        return null;
    }

    // Check if paste has exceeded view limit
    if (paste.maxViews !== null && paste.viewCount >= paste.maxViews) {
        await redis.del(key);
        return null;
    }

    return paste.content;
}

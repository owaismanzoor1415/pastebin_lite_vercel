import { Redis } from "@upstash/redis";

// Create Redis client instance
// Uses UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN env vars
let redis: Redis | null = null;

export function getRedisClient(): Redis {
    if (!redis) {
        // Check if we have the required environment variables
        const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
        const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

        if (!url || !token) {
            throw new Error(
                "Redis environment variables not configured. Please set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN"
            );
        }

        redis = new Redis({
            url,
            token,
        });
    }
    return redis;
}

// Check if Redis is configured (for health check)
export function isRedisConfigured(): boolean {
    const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    return !!(url && token);
}

// Test Redis connection
export async function testRedisConnection(): Promise<boolean> {
    try {
        const client = getRedisClient();
        await client.ping();
        return true;
    } catch {
        return false;
    }
}

import { NextResponse } from "next/server";
import { testRedisConnection, isRedisConfigured } from "@/app/lib/redis";

export const dynamic = "force-dynamic";
export const runtime = "edge";

export async function GET() {
    try {
        // Check if Redis is configured
        if (!isRedisConfigured()) {
            return NextResponse.json(
                { ok: false, error: "Persistence layer not configured" },
                { status: 503 }
            );
        }

        // Test Redis connection
        const isConnected = await testRedisConnection();

        if (!isConnected) {
            return NextResponse.json(
                { ok: false, error: "Unable to connect to persistence layer" },
                { status: 503 }
            );
        }

        return NextResponse.json({ ok: true }, { status: 200 });
    } catch (error) {
        console.error("Health check failed:", error);
        return NextResponse.json(
            { ok: false, error: "Health check failed" },
            { status: 503 }
        );
    }
}

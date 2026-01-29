import { NextRequest, NextResponse } from "next/server";
import { createPaste } from "@/app/lib/paste";

export const dynamic = "force-dynamic";
export const runtime = "edge";

interface CreatePasteBody {
    content: string;
    ttl_seconds?: number;
    max_views?: number;
}

export async function POST(request: NextRequest) {
    try {
        // Parse request body
        let body: CreatePasteBody;
        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { error: "Invalid JSON body" },
                { status: 400 }
            );
        }

        // Validate content
        if (!body.content || typeof body.content !== "string") {
            return NextResponse.json(
                { error: "content is required and must be a non-empty string" },
                { status: 400 }
            );
        }

        if (body.content.trim().length === 0) {
            return NextResponse.json(
                { error: "content must be a non-empty string" },
                { status: 400 }
            );
        }

        // Validate ttl_seconds
        if (body.ttl_seconds !== undefined) {
            if (
                typeof body.ttl_seconds !== "number" ||
                !Number.isInteger(body.ttl_seconds) ||
                body.ttl_seconds < 1
            ) {
                return NextResponse.json(
                    { error: "ttl_seconds must be an integer >= 1" },
                    { status: 400 }
                );
            }
        }

        // Validate max_views
        if (body.max_views !== undefined) {
            if (
                typeof body.max_views !== "number" ||
                !Number.isInteger(body.max_views) ||
                body.max_views < 1
            ) {
                return NextResponse.json(
                    { error: "max_views must be an integer >= 1" },
                    { status: 400 }
                );
            }
        }

        // Create the paste
        const { id } = await createPaste({
            content: body.content,
            ttl_seconds: body.ttl_seconds,
            max_views: body.max_views,
        });

        // Build the URL
        const host = request.headers.get("host") || "localhost:3000";
        const protocol = request.headers.get("x-forwarded-proto") || "https";
        const url = `${protocol}://${host}/p/${id}`;

        return NextResponse.json(
            {
                id,
                url,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Failed to create paste:", error);
        return NextResponse.json(
            { error: "Failed to create paste" },
            { status: 500 }
        );
    }
}

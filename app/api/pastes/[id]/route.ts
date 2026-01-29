import { NextRequest, NextResponse } from "next/server";
import { getPaste } from "@/app/lib/paste";

export const dynamic = "force-dynamic";
export const runtime = "edge";

type Params = Promise<{ id: string }>;

export async function GET(
    request: NextRequest,
    { params }: { params: Params }
) {
    try {
        const { id } = await params;

        // Check for x-test-now-ms header in TEST_MODE
        let testNowMs: number | undefined;
        if (process.env.TEST_MODE === "1") {
            const testNowHeader = request.headers.get("x-test-now-ms");
            if (testNowHeader) {
                testNowMs = parseInt(testNowHeader, 10);
                if (isNaN(testNowMs)) {
                    testNowMs = undefined;
                }
            }
        }

        // Get the paste (this increments view count)
        const paste = await getPaste(id, testNowMs);

        if (!paste) {
            return NextResponse.json(
                { error: "Paste not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(paste, { status: 200 });
    } catch (error) {
        console.error("Failed to get paste:", error);
        return NextResponse.json(
            { error: "Failed to get paste" },
            { status: 500 }
        );
    }
}

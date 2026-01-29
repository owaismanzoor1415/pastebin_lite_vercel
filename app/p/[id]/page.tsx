import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getPaste } from "@/app/lib/paste";
import PasteView from "@/app/components/PasteView";

export const dynamic = "force-dynamic";
export const runtime = "edge";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }) {
    const { id } = await params;
    return {
        title: `Paste ${id} - PasteBin Lite`,
        description: `View paste ${id} - Secure text sharing with expiration and view limits`,
        robots: "noindex, nofollow",
    };
}

export default async function ViewPastePage({ params }: { params: Params }) {
    const { id } = await params;

    // Check for x-test-now-ms header in TEST_MODE
    let testNowMs: number | undefined;
    if (process.env.TEST_MODE === "1") {
        const headersList = await headers();
        const testNowHeader = headersList.get("x-test-now-ms");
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
        notFound();
    }

    return (
        <PasteView
            content={paste.content}
            id={id}
            remainingViews={paste.remaining_views}
            expiresAt={paste.expires_at}
        />
    );
}

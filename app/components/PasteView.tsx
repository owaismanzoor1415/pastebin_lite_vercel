"use client";

import { useState, useEffect } from "react";

interface PasteViewProps {
    content: string;
    id: string;
    remainingViews?: number | null;
    expiresAt?: string | null;
}

export default function PasteView({ content, id, remainingViews, expiresAt }: PasteViewProps) {
    const [copied, setCopied] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    const lines = content.split("\n");
    const lineCount = lines.length;
    const charCount = content.length;
    const lineNumWidth = String(lineCount).length;

    const formatExpiry = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diff = date.getTime() - now.getTime();

        if (diff <= 0) return "Expired";

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (days > 0) return `${days}d ${hours}h remaining`;
        if (hours > 0) return `${hours}h ${minutes}m remaining`;
        return `${minutes}m remaining`;
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,transparent_60%)]" />

                {/* Grid lines */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
                        backgroundSize: '100px 100px'
                    }}
                />
            </div>

            {/* Navigation */}
            <nav className={`relative z-50 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                <div className="max-w-6xl mx-auto px-6 py-5">
                    <div className="flex items-center justify-between">
                        <a href="/" className="flex items-center gap-3 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-purple-500 blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold">PasteBin<span className="text-purple-400">Lite</span></h1>
                                <p className="text-xs text-white/40">Secure text sharing</p>
                            </div>
                        </a>
                        <a
                            href="/"
                            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white text-sm font-medium transition-all shadow-lg shadow-purple-500/20"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            <span className="hidden sm:inline">New Paste</span>
                        </a>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className={`relative z-10 max-w-6xl mx-auto px-6 py-8 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                        <a
                            href="/"
                            className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span className="text-sm">Back</span>
                        </a>
                        <div className="h-4 w-px bg-white/10" />
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Paste <code className="text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-lg font-mono">{id}</code>
                        </h2>
                    </div>

                    <button
                        onClick={copyToClipboard}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${copied
                                ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                                : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                            }`}
                    >
                        {copied ? (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                Copied to Clipboard!
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copy Content
                            </>
                        )}
                    </button>
                </div>

                {/* Metadata Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-sm text-white/60">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
                        </svg>
                        {lineCount} lines
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-sm text-white/60">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {charCount.toLocaleString()} chars
                    </span>

                    {remainingViews !== null && remainingViews !== undefined && (
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium ${remainingViews <= 1
                                ? 'bg-red-500/10 border-red-500/30 text-red-400'
                                : 'bg-pink-500/10 border-pink-500/30 text-pink-400'
                            }`}>
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            {remainingViews === 0 ? 'Last view!' : `${remainingViews} view${remainingViews > 1 ? 's' : ''} left`}
                        </span>
                    )}

                    {expiresAt && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 rounded-lg border border-cyan-500/30 text-sm text-cyan-400 font-medium">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {formatExpiry(expiresAt)}
                        </span>
                    )}
                </div>

                {/* Code Viewer */}
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600/30 via-purple-600/30 to-pink-600/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                    <div className="relative bg-[#111118] rounded-2xl border border-white/10 overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="flex gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                                </div>
                                <span className="text-sm text-white/30 font-mono">{id}.txt</span>
                            </div>
                            <span className="text-xs text-white/20 font-mono">UTF-8</span>
                        </div>

                        {/* Code with Line Numbers */}
                        <div className="flex overflow-x-auto">
                            {/* Line Numbers */}
                            <div className="flex-shrink-0 py-4 pl-4 pr-2 select-none border-r border-white/5 bg-white/[0.01]">
                                {lines.map((_, i) => (
                                    <div
                                        key={i}
                                        className="text-right text-white/20 text-sm font-mono leading-6 px-2"
                                        style={{ minWidth: `${lineNumWidth + 1}ch` }}
                                    >
                                        {i + 1}
                                    </div>
                                ))}
                            </div>

                            {/* Content */}
                            <pre className="flex-1 py-4 px-4 overflow-x-auto">
                                <code className="text-white/90 font-mono text-sm leading-6">
                                    {lines.map((line, i) => (
                                        <div
                                            key={i}
                                            className="hover:bg-white/[0.02] -mx-4 px-4 transition-colors"
                                        >
                                            {line || "\u00A0"}
                                        </div>
                                    ))}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 mt-6">
                    <button
                        onClick={copyToClipboard}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-white/70 hover:text-white text-sm font-medium transition-all border border-white/10"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy Again
                    </button>
                    <a
                        href="/"
                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white text-sm font-medium transition-all shadow-lg shadow-purple-500/20"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Create New Paste
                    </a>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 border-t border-white/5 mt-20">
                <div className="max-w-6xl mx-auto px-6 py-8 text-center">
                    <p className="text-sm text-white/30">PasteBin Lite • Secure Text Sharing</p>
                </div>
            </footer>
        </div>
    );
}

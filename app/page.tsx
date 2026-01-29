"use client";

import { useState, useEffect } from "react";

interface PasteResult {
  id: string;
  url: string;
}

export default function Home() {
  const [content, setContent] = useState("");
  const [ttlSeconds, setTtlSeconds] = useState<string>("");
  const [maxViews, setMaxViews] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PasteResult | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setIsSubmitting(true);

    try {
      const body: { content: string; ttl_seconds?: number; max_views?: number } = {
        content,
      };

      if (ttlSeconds && parseInt(ttlSeconds) >= 1) {
        body.ttl_seconds = parseInt(ttlSeconds);
      }

      if (maxViews && parseInt(maxViews) >= 1) {
        body.max_views = parseInt(maxViews);
      }

      const response = await fetch("/api/pastes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create paste");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const resetForm = () => {
    setResult(null);
    setContent("");
    setTtlSeconds("");
    setMaxViews("");
  };

  const ttlPresets = [
    { label: "10 min", value: 600 },
    { label: "1 hour", value: 3600 },
    { label: "1 day", value: 86400 },
    { label: "7 days", value: 604800 },
  ];

  const viewPresets = [1, 5, 10, 50];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(88,28,135,0.15)_0%,transparent_70%)]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(168,85,247,0.12)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(236,72,153,0.08)_0%,transparent_60%)]" />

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
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500 blur-lg opacity-50" />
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
            </div>
            <div className="flex items-center gap-4">
              <a
                href="/api/healthz"
                target="_blank"
                className="text-sm text-white/40 hover:text-white/70 transition-colors hidden sm:block"
              >
                API Status
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5"
              >
                <svg className="w-5 h-5 text-white/60" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className={`relative z-10 max-w-7xl mx-auto px-6 py-8 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-white/60">Encrypted • Auto-expire • View-limited</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Share code & text
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              securely & privately
            </span>
          </h2>
          <p className="text-lg text-white/40 max-w-xl mx-auto">
            Create pastes that self-destruct. Set expiration times and view limits for maximum security.
          </p>
        </div>

        {result ? (
          /* Success State */
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl" />
              <div className="relative bg-[#111118] rounded-2xl border border-green-500/20 overflow-hidden">
                {/* Success Header */}
                <div className="bg-green-500/10 px-6 py-4 border-b border-green-500/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Paste Created Successfully!</h3>
                    <p className="text-sm text-white/50">Your paste is ready to share</p>
                  </div>
                </div>

                {/* URL Section */}
                <div className="p-6 space-y-4">
                  <div>
                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2 block">
                      Share this link
                    </label>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-black/40 rounded-xl px-4 py-3.5 border border-white/10 overflow-hidden">
                        <code className="text-green-300 font-mono text-sm truncate block">{result.url}</code>
                      </div>
                      <button
                        onClick={() => copyToClipboard(result.url, "url")}
                        className={`px-5 rounded-xl font-medium transition-all flex items-center gap-2 ${copied === "url"
                            ? 'bg-green-500 text-white'
                            : 'bg-white/10 text-white hover:bg-white/20'
                          }`}
                      >
                        {copied === "url" ? (
                          <>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="hidden sm:inline">Copied!</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                      <a
                        href={result.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 transition-all flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span className="hidden sm:inline">Open</span>
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <button
                      onClick={resetForm}
                      className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-white/70 hover:text-white font-medium transition-all border border-white/10"
                    >
                      Create Another Paste
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Form State */
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Main Editor */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/50 via-pink-600/50 to-orange-600/50 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="relative bg-[#111118] rounded-2xl border border-white/10 overflow-hidden">
                  {/* Editor Toolbar */}
                  <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-red-500/80" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <span className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-sm text-white/30 font-mono">untitled.txt</span>
                    </div>
                    <div className="text-xs text-white/25 font-mono">
                      {content.split('\n').length} lines • {content.length} chars
                    </div>
                  </div>

                  {/* Textarea */}
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={`// Paste your code or text here...

function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet('World');`}
                    required
                    className="w-full min-h-[400px] bg-transparent text-white/90 px-5 py-4 resize-y
                               placeholder:text-white/20 font-mono text-sm leading-relaxed
                               focus:outline-none border-0"
                    spellCheck={false}
                  />
                </div>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Expiration */}
                <div className="bg-[#111118] rounded-xl border border-white/10 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-white text-sm">Expiration Time</h3>
                      <p className="text-xs text-white/40">Auto-delete after duration</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {ttlPresets.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setTtlSeconds(ttlSeconds === preset.value.toString() ? "" : preset.value.toString())}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${ttlSeconds === preset.value.toString()
                            ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                            : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                          }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <input
                    type="number"
                    min="1"
                    value={ttlSeconds}
                    onChange={(e) => setTtlSeconds(e.target.value)}
                    placeholder="Or enter custom seconds..."
                    className="w-full bg-black/30 rounded-lg px-4 py-2.5 text-sm text-white
                               border border-white/10 focus:border-cyan-500/50 focus:outline-none
                               placeholder:text-white/25 transition-colors"
                  />
                </div>

                {/* View Limit */}
                <div className="bg-[#111118] rounded-xl border border-white/10 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-white text-sm">View Limit</h3>
                      <p className="text-xs text-white/40">Burn after X views</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {viewPresets.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setMaxViews(maxViews === num.toString() ? "" : num.toString())}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${maxViews === num.toString()
                            ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/25'
                            : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                          }`}
                      >
                        {num} {num === 1 ? 'view' : 'views'}
                      </button>
                    ))}
                  </div>

                  <input
                    type="number"
                    min="1"
                    value={maxViews}
                    onChange={(e) => setMaxViews(e.target.value)}
                    placeholder="Or enter custom limit..."
                    className="w-full bg-black/30 rounded-lg px-4 py-2.5 text-sm text-white
                               border border-white/10 focus:border-pink-500/50 focus:outline-none
                               placeholder:text-white/25 transition-colors"
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || !content.trim()}
                className="relative w-full group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-xl" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative px-8 py-4 flex items-center justify-center gap-2 font-semibold text-white">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Creating Paste...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Create Paste
                    </>
                  )}
                </div>
              </button>
            </form>
          </div>
        )}

        {/* Features Grid */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-center text-white/30 text-sm font-medium uppercase tracking-widest mb-8">
            Why PasteBin Lite?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
                title: "Secure",
                description: "End-to-end encrypted storage",
                gradient: "from-purple-500 to-violet-600"
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Auto-Expire",
                description: "Set custom TTL duration",
                gradient: "from-cyan-500 to-blue-600"
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  </svg>
                ),
                title: "Burn After Read",
                description: "Limit total view count",
                gradient: "from-pink-500 to-rose-600"
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Fast",
                description: "Global edge network",
                gradient: "from-amber-500 to-orange-600"
              }
            ].map((feature, i) => (
              <div key={i} className="bg-[#111118] rounded-xl border border-white/5 p-5 hover:border-white/10 transition-colors">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-3`}>
                  {feature.icon}
                </div>
                <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                <p className="text-sm text-white/40">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © 2026 PasteBin Lite. Built with Next.js & Upstash Redis.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">API</a>
            <a href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

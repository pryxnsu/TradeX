import Link from 'next/link';
import { ArrowRight, Github, Play } from 'lucide-react';

export default function HeroSection() {
    const demoUrl = process.env.NEXT_PUBLIC_DEMO_URL;

    return (
        <section className="relative overflow-hidden pt-20 pb-12 sm:pt-24 lg:pt-28">
            {/* Single surgical overhead spotlight */}
            <div
                aria-hidden="true"
                className="tx-obsidian-spotlight pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto max-w-[1160px] px-6">
                {/* Centered hero header */}
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-[42px] leading-[1.04] font-medium tracking-[-0.035em] text-balance text-[#F7F8F8] sm:text-[56px] lg:text-[64px]">
                        Real-time markets,
                        <br />
                        executed atomically.
                    </h1>

                    <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-[1.6] text-[#8A8F98]">
                        Live WebSocket quotes, Redis Pub/Sub streaming, and transactional order
                        execution across four decoupled services.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/webtrading"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#E5E5E6] px-5 py-2 text-[13.5px] font-medium text-[#08090A] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Launch terminal
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>

                        <a
                            href="https://github.com/pryxnsu/tradex-frontend"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2 text-[13.5px] font-medium text-[#F7F8F8] transition-colors hover:border-white/25 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                        >
                            <Github className="size-3.5" aria-hidden="true" />
                            Star on GitHub
                        </a>
                    </div>
                </div>

                {/* Minimal specular-lit gallery frame for walkthrough video */}
                <div id="demo" className="relative mx-auto mt-16 max-w-[1040px] scroll-mt-24">
                    {/* Subtle overhead studio glow */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-white/[0.06] blur-[90px]"
                    />

                    {/* 1px metallic top-lit gradient bezel fading into #08090A */}
                    <div className="relative rounded-[18px] bg-gradient-to-b from-white/[0.16] via-white/[0.05] to-white/[0.01] p-px shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]">
                        <div className="rounded-[17px] bg-[#0B0C0E]/90 p-1.5 backdrop-blur-sm sm:p-2">
                            <div className="aspect-video w-full overflow-hidden rounded-[12px] bg-black ring-1 ring-white/[0.06]">
                                {demoUrl ? (
                                    <iframe
                                        className="h-full w-full"
                                        src={demoUrl}
                                        title="TradeX platform walkthrough"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    />
                                ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0B0C0E] px-6 text-center">
                                        <span className="flex size-12 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F7F8F8]">
                                            <Play
                                                className="size-5 translate-x-0.5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <p className="text-sm text-[#8A8F98]">
                                            Walkthrough video URL is not configured in this
                                            environment.
                                        </p>
                                        <Link
                                            href="/webtrading"
                                            className="text-xs font-medium text-[#F7F8F8] underline underline-offset-4"
                                        >
                                            Open the live trading terminal
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <p className="mt-4 text-center font-mono text-[11px] tracking-wide text-[#8A8F98]/70">
                        Platform walkthrough · live streaming &amp; order execution
                    </p>
                </div>
            </div>
        </section>
    );
}

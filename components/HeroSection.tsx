import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="pt-20 pb-20 sm:pt-28 sm:pb-24">
            <div className="mx-auto max-w-5xl px-6">
                <p className="font-mono text-xs tracking-wider text-emerald-400/90 uppercase">
                    Distributed Trading Platform
                </p>

                <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-zinc-100 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
                    Real-time market streaming and atomic order execution.
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-zinc-400 sm:text-lg">
                    Trade global instruments with live market feeds, interactive charts, and instant
                    order execution—synchronized in real time across every open position.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                        href="/webtrading"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                    >
                        Launch Terminal
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>

                    <a
                        href="https://github.com/pryxnsu/tradex-frontend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                        View Source
                        <ArrowUpRight className="size-4 text-zinc-500" aria-hidden="true" />
                    </a>
                </div>

                {/* Minimal framed demo walkthrough */}
                <div
                    id="demo"
                    className="mt-16 overflow-hidden rounded-xl border border-white/10 bg-[#121212] p-1.5 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]"
                >
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
                        <iframe
                            className="h-full w-full"
                            src={process.env.NEXT_PUBLIC_DEMO_URL}
                            title="TradeX platform walkthrough"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

import Link from 'next/link';
import { ArrowRight, Github } from 'lucide-react';

export default function LandingFooter() {
    return (
        <>
            {/* Dramatic closing display CTA */}
            <section className="relative overflow-hidden border-t border-white/[0.08] py-24 sm:py-32">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-end">
                    <h2 className="text-[40px] leading-[1.04] font-medium tracking-[-0.03em] text-balance sm:text-[56px]">
                        <span className="text-[#F7F8F8]">Built to stream live.</span>
                        <br />
                        <span className="text-[#8A8F98]">Open to inspect.</span>
                    </h2>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/webtrading"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#E5E5E6] px-5 py-2 text-[13.5px] font-medium text-[#08090A] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Launch terminal
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                        <a
                            href="https://github.com/pryxnsu/TradeX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-5 py-2 text-[13.5px] font-medium text-[#F7F8F8] transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                        >
                            <Github className="size-3.5" aria-hidden="true" />
                            GitHub
                        </a>
                    </div>
                </div>
            </section>

            {/* Minimal hairline footer */}
            <footer className="border-t border-white/[0.08] py-10">
                <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-6 text-[13px] text-[#8A8F98] sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <span className="font-medium text-[#F7F8F8]">TradeX</span>
                        <span className="text-white/20" aria-hidden="true">
                            ·
                        </span>
                        <span>
                            Built by{' '}
                            <a
                                href="https://priyanshu.me"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#F7F8F8]/85 transition-colors hover:text-[#F7F8F8]"
                            >
                                Priyanshu Kumar
                            </a>
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">
                        <a
                            href="https://github.com/pryxnsu/exness-layer"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#F7F8F8]"
                        >
                            layer
                        </a>
                        <a
                            href="https://github.com/pryxnsu/exness-ws"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#F7F8F8]"
                        >
                            ws
                        </a>
                        <a
                            href="https://github.com/pryxnsu/exness-http-server"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#F7F8F8]"
                        >
                            http-server
                        </a>
                        <a
                            href="https://github.com/pryxnsu/TradeX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#F7F8F8]"
                        >
                            frontend
                        </a>
                        <Link href="/login" className="hover:text-[#F7F8F8]">
                            Log in
                        </Link>
                    </div>
                </div>
            </footer>
        </>
    );
}

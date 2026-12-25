import Link from 'next/link';
import { Github } from 'lucide-react';

export default function LandingNavbar() {
    return (
        <header className="sticky top-0 z-50 h-16 border-b border-white/[0.08] bg-[#08090A]/75 backdrop-blur-xl">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#E5E5E6] focus:px-4 py-1.5 focus:text-xs focus:font-medium focus:text-[#08090A] focus:outline-none"
            >
                Skip to main content
            </a>

            <nav
                aria-label="Primary"
                className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-6"
            >
                <div className="flex items-center gap-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[14px] font-medium tracking-tight text-[#F7F8F8] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                    >
                        <span
                            aria-hidden="true"
                            className="flex size-5 items-center justify-center rounded-[5px] border border-white/15 bg-white/[0.06]"
                        >
                            <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                className="size-3"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M2.5 11L5.75 7.75L8.25 10L13.5 4.75"
                                    stroke="#F7F8F8"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                        <span>TradeX</span>
                    </Link>

                    <div className="hidden items-center gap-6 text-[13px] text-[#8A8F98] md:flex">
                        <a
                            href="#pipeline"
                            className="transition-colors hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                        >
                            Pipeline
                        </a>
                        <a
                            href="#proof"
                            className="transition-colors hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                        >
                            Execution
                        </a>
                        <a
                            href="https://github.com/pryxnsu/TradeX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                        >
                            Source
                        </a>
                    </div>
                </div>

                <div className="flex items-center gap-3.5">
                    <a
                        href="https://github.com/pryxnsu/TradeX"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="TradeX on GitHub"
                        className="hidden size-7 items-center justify-center rounded-full text-[#8A8F98] transition-colors hover:bg-white/[0.06] hover:text-[#F7F8F8] sm:inline-flex"
                    >
                        <Github className="size-3.5" aria-hidden="true" />
                    </a>
                    <Link
                        href="/login"
                        className="text-[13px] text-[#8A8F98] transition-colors hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                    >
                        Log in
                    </Link>
                    <Link
                        href="/webtrading"
                        className="inline-flex min-h-8 items-center rounded-full bg-[#E5E5E6] px-3.5 py-1 text-[13px] font-medium text-[#08090A] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Open terminal
                    </Link>
                </div>
            </nav>
        </header>
    );
}

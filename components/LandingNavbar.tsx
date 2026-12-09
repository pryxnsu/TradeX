import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function LandingNavbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0D0D0D]/85 backdrop-blur-md">
            <nav
                aria-label="Primary"
                className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
            >
                <Link
                    href="/"
                    className="text-base font-semibold tracking-tight text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
                >
                    Trade<span className="text-emerald-400">X</span>
                </Link>

                <div className="flex items-center gap-6 text-sm">
                    <a
                        href="#architecture"
                        className="hidden text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:inline"
                    >
                        Architecture
                    </a>
                    <a
                        href="https://github.com/pryxnsu/tradex-frontend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:inline-flex"
                    >
                        GitHub
                        <ArrowUpRight className="size-3.5 text-zinc-500" aria-hidden="true" />
                    </a>
                    <Link
                        href="/login"
                        className="text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
                    >
                        Sign in
                    </Link>
                    <Link
                        href="/webtrading"
                        className="rounded-lg bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                        Launch
                    </Link>
                </div>
            </nav>
        </header>
    );
}

import Link from 'next/link';

export default function LandingFooter() {
    return (
        <footer className="border-t border-white/[0.08]">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row">
                <div className="flex items-center gap-2">
                    <span className="font-medium text-zinc-200">
                        Trade<span className="text-emerald-400">X</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>&copy; {new Date().getFullYear()}</span>
                </div>

                <div>
                    Built by{' '}
                    <a
                        href="https://priyanshu.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-300 transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                        Priyanshu Kumar
                    </a>
                </div>

                <div className="flex items-center gap-5">
                    <a
                        href="https://github.com/pryxnsu/tradex-frontend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://x.com/pryxnsu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                        X
                    </a>
                    <Link
                        href="/login"
                        className="transition-colors hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                        Sign in
                    </Link>
                </div>
            </div>
        </footer>
    );
}

import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
    {
        name: 'Layer',
        repo: 'pryxnsu/exness-layer',
        href: 'https://github.com/pryxnsu/exness-layer',
        summary: 'Consumes live market prices from Alpaca and publishes ticker updates via Redis Pub/Sub.',
    },
    {
        name: 'WebSocket Server',
        repo: 'pryxnsu/exness-ws',
        href: 'https://github.com/pryxnsu/exness-ws',
        summary: 'Maintains persistent client connections and streams live quotes, PnL, and trading events.',
    },
    {
        name: 'HTTP Server',
        repo: 'pryxnsu/exness-http-server',
        href: 'https://github.com/pryxnsu/exness-http-server',
        summary: 'Hono REST API handling OAuth authentication, accounts, margin, and atomic order execution.',
    },
    {
        name: 'Web Terminal',
        repo: 'pryxnsu/tradex-frontend',
        href: 'https://github.com/pryxnsu/tradex-frontend',
        summary: 'Next.js trading workspace with Lightweight Charts, live watchlists, and position blotters.',
    },
];

export default function ArchitectureSection() {
    return (
        <section
            id="architecture"
            className="scroll-mt-16 border-t border-white/[0.08] py-20 sm:py-24"
        >
            <div className="mx-auto max-w-5xl px-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                            Architecture
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-zinc-100 sm:text-3xl">
                            Four decoupled services
                        </h2>
                    </div>
                    <p className="font-mono text-xs text-zinc-500">
                        Alpaca → Layer → Redis Pub/Sub → WS → Client
                    </p>
                </div>

                <ol className="scroll-reveal mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {SERVICES.map((service, index) => (
                        <li
                            key={service.name}
                            className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
                        >
                            <div className="flex items-center gap-4 sm:col-span-4">
                                <span className="font-mono text-xs text-zinc-500">
                                    0{index + 1}
                                </span>
                                <h3 className="text-sm font-medium text-zinc-100">
                                    {service.name}
                                </h3>
                            </div>

                            <p className="text-sm leading-relaxed text-pretty text-zinc-400 sm:col-span-5">
                                {service.summary}
                            </p>

                            <div className="sm:col-span-3 sm:text-right">
                                <a
                                    href={service.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                                >
                                    <span>{service.repo}</span>
                                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                                </a>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

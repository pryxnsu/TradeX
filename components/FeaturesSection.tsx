const CAPABILITIES = [
    {
        title: 'Live Market Streaming',
        description:
            'Real-time bid and ask updates pushed over WebSockets from Redis Pub/Sub with zero polling.',
    },
    {
        title: 'Atomic Order Execution',
        description:
            'Market orders and position closures validate margin, balance, and leverage in a single backend transaction.',
    },
    {
        title: 'Interactive Charting',
        description:
            'Responsive TradingView Lightweight Charts integrated for multi-timeframe price analysis.',
    },
    {
        title: 'Synchronized Account State',
        description:
            'Open positions, unrealized PnL, and free margin recalculate continuously as ticks arrive.',
    },
];

export default function FeaturesSection() {
    return (
        <section
            id="capabilities"
            className="scroll-mt-16 border-t border-white/[0.08] py-20 sm:py-24"
        >
            <div className="mx-auto max-w-5xl px-6">
                <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                    Capabilities
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-zinc-100 sm:text-3xl">
                    Built for low-latency state
                </h2>

                <div className="scroll-reveal mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
                    {CAPABILITIES.map((feature) => (
                        <article key={feature.title} className="bg-[#0D0D0D] p-7">
                            <h3 className="text-base font-medium text-zinc-100">{feature.title}</h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-pretty text-zinc-400">
                                {feature.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

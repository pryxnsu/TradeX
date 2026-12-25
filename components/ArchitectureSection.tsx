import {
    Activity,
    ArrowUpRight,
    Database,
    Globe,
    Monitor,
    Radio,
    Server,
} from 'lucide-react';

interface NodeProps {
    name: string;
    subtitle: string;
    href?: string;
    dashed?: boolean;
    icon: React.ReactNode;
}

function Node({ name, subtitle, href, dashed = false, icon }: NodeProps) {
    const base = dashed
        ? 'border-dashed border-white/[0.12] bg-transparent'
        : 'border-white/[0.09] bg-[#0C0D10] hover:border-white/[0.22] hover:bg-[#101216]';

    const content = (
        <>
            <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-[#F7F8F8]/85">
                    {icon}
                </span>
                <div className="min-w-0">
                    <div className="whitespace-nowrap text-[13px] font-medium tracking-[-0.01em] text-[#F7F8F8]">
                        {name}
                    </div>
                    <div className="whitespace-nowrap font-mono text-[10.5px] text-[#8A8F98]">
                        {subtitle}
                    </div>
                </div>
            </div>
            {href ? (
                <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-[#8A8F98]/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F7F8F8]"
                />
            ) : null}
        </>
    );

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex h-full w-full items-center justify-between gap-2 rounded-xl border px-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 ${base}`}
            >
                {content}
            </a>
        );
    }

    return (
        <div
            className={`flex h-full w-full items-center justify-between gap-2 rounded-xl border px-3.5 ${base}`}
        >
            {content}
        </div>
    );
}

export default function ArchitectureSection() {
    return (
        <section
            id="pipeline"
            className="scroll-mt-20 border-t border-white/[0.08] py-24 sm:py-32"
        >
            <div className="mx-auto max-w-[1160px] px-6">
                <div className="max-w-2xl">
                    <h2 className="text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[#F7F8F8] sm:text-[34px]">
                        Four decoupled services.
                        <br />
                        <span className="text-[#8A8F98]">
                            One streaming plane, one control plane.
                        </span>
                    </h2>
                </div>

                {/* Minimal frameless diagram sitting directly on #08090A */}
                <div className="scroll-reveal relative mt-14">
                    {/* Desktop layout (1080 x 260 logical coordinates) */}
                    <div className="relative hidden aspect-[1080/260] w-full lg:block">
                        <svg
                            viewBox="0 0 1080 260"
                            fill="none"
                            className="pointer-events-none absolute inset-0 h-full w-full"
                            aria-hidden="true"
                        >
                            {/* Whisper-thin monochrome tracks */}
                            {/* Alpaca -> Layer */}
                            <line
                                x1="176"
                                y1="68"
                                x2="250"
                                y2="68"
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="1"
                            />
                            {/* Layer -> Redis Pub/Sub */}
                            <line
                                x1="450"
                                y1="68"
                                x2="524"
                                y2="68"
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="1"
                            />
                            {/* Redis Pub/Sub -> WS Server */}
                            <line
                                x1="728"
                                y1="68"
                                x2="802"
                                y2="68"
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="1"
                            />
                            {/* WS Server -> Frontend (clean vertical drop) */}
                            <line
                                x1="904"
                                y1="102"
                                x2="904"
                                y2="178"
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="1"
                            />
                            {/* HTTP API <-> Frontend (clean horizontal rail) */}
                            <line
                                x1="728"
                                y1="212"
                                x2="802"
                                y2="212"
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="1"
                            />

                            {/* Delicate traveling pulse */}
                            <line
                                x1="176"
                                y1="68"
                                x2="250"
                                y2="68"
                                stroke="rgba(255,255,255,0.55)"
                                strokeWidth="1.25"
                                className="tx-beam-line"
                            />
                            <line
                                x1="450"
                                y1="68"
                                x2="524"
                                y2="68"
                                stroke="rgba(255,255,255,0.55)"
                                strokeWidth="1.25"
                                className="tx-beam-line"
                            />
                            <line
                                x1="728"
                                y1="68"
                                x2="802"
                                y2="68"
                                stroke="rgba(255,255,255,0.55)"
                                strokeWidth="1.25"
                                className="tx-beam-line"
                            />
                            <line
                                x1="904"
                                y1="102"
                                x2="904"
                                y2="178"
                                stroke="rgba(255,255,255,0.55)"
                                strokeWidth="1.25"
                                className="tx-beam-line"
                            />
                            <line
                                x1="728"
                                y1="212"
                                x2="802"
                                y2="212"
                                stroke="rgba(255,255,255,0.45)"
                                strokeWidth="1.25"
                                className="tx-beam-line-slow"
                            />

                            {/* Quiet monospace edge labels */}
                            <text
                                x="213"
                                y="56"
                                textAnchor="middle"
                                fill="#6E7480"
                                fontSize="9.5"
                                fontFamily="var(--font-geist-mono), monospace"
                                letterSpacing="0.08em"
                            >
                                FEED
                            </text>
                            <text
                                x="487"
                                y="56"
                                textAnchor="middle"
                                fill="#6E7480"
                                fontSize="9.5"
                                fontFamily="var(--font-geist-mono), monospace"
                                letterSpacing="0.08em"
                            >
                                PUB
                            </text>
                            <text
                                x="765"
                                y="56"
                                textAnchor="middle"
                                fill="#6E7480"
                                fontSize="9.5"
                                fontFamily="var(--font-geist-mono), monospace"
                                letterSpacing="0.08em"
                            >
                                SUB
                            </text>
                            <text
                                x="918"
                                y="143"
                                textAnchor="start"
                                fill="#6E7480"
                                fontSize="9.5"
                                fontFamily="var(--font-geist-mono), monospace"
                                letterSpacing="0.08em"
                            >
                                WS
                            </text>
                            <text
                                x="765"
                                y="200"
                                textAnchor="middle"
                                fill="#6E7480"
                                fontSize="9.5"
                                fontFamily="var(--font-geist-mono), monospace"
                                letterSpacing="0.08em"
                            >
                                REST
                            </text>
                        </svg>

                        {/* Row 1: Streaming plane */}
                        <div className="absolute left-[0%] top-[13.1%] h-[26.1%] w-[16.3%]">
                            <Node
                                name="Alpaca"
                                subtitle="Market feed"
                                dashed
                                icon={<Globe className="size-4 text-[#8A8F98]" aria-hidden="true" />}
                            />
                        </div>

                        <div className="absolute left-[23.15%] top-[13.1%] h-[26.1%] w-[18.5%]">
                            <Node
                                name="Layer"
                                subtitle="exness-layer"
                                href="https://github.com/pryxnsu/exness-layer"
                                icon={<Activity className="size-4" aria-hidden="true" />}
                            />
                        </div>

                        <div className="absolute left-[48.5%] top-[13.1%] h-[26.1%] w-[18.9%]">
                            <Node
                                name="Redis Pub/Sub"
                                subtitle="Message bus"
                                icon={<Database className="size-4" aria-hidden="true" />}
                            />
                        </div>

                        <div className="absolute left-[74.25%] top-[13.1%] h-[26.1%] w-[18.9%]">
                            <Node
                                name="WS Server"
                                subtitle="exness-ws"
                                href="https://github.com/pryxnsu/exness-ws"
                                icon={<Radio className="size-4" aria-hidden="true" />}
                            />
                        </div>

                        {/* Row 2: Control plane — generous width so no repo name truncates */}
                        <div className="absolute left-[46.1%] top-[68.4%] h-[26.1%] w-[21.3%]">
                            <Node
                                name="HTTP API"
                                subtitle="exness-http-server"
                                href="https://github.com/pryxnsu/exness-http-server"
                                icon={<Server className="size-4" aria-hidden="true" />}
                            />
                        </div>

                        <div className="absolute left-[74.25%] top-[68.4%] h-[26.1%] w-[18.9%]">
                            <Node
                                name="Frontend"
                                subtitle="tradex-frontend"
                                href="https://github.com/pryxnsu/tradex-frontend"
                                icon={<Monitor className="size-4" aria-hidden="true" />}
                            />
                        </div>
                    </div>

                    {/* Mobile / Tablet vertical layout */}
                    <div className="flex flex-col items-stretch gap-2.5 lg:hidden">
                        <div className="h-[68px]">
                            <Node
                                name="Alpaca"
                                subtitle="Market feed"
                                dashed
                                icon={<Globe className="size-4 text-[#8A8F98]" aria-hidden="true" />}
                            />
                        </div>
                        <div className="mx-auto h-4 w-px bg-white/15" aria-hidden="true" />
                        <div className="h-[68px]">
                            <Node
                                name="Layer"
                                subtitle="exness-layer"
                                href="https://github.com/pryxnsu/exness-layer"
                                icon={<Activity className="size-4" aria-hidden="true" />}
                            />
                        </div>
                        <div className="mx-auto h-4 w-px bg-white/15" aria-hidden="true" />
                        <div className="h-[68px]">
                            <Node
                                name="Redis Pub/Sub"
                                subtitle="Message bus"
                                icon={<Database className="size-4" aria-hidden="true" />}
                            />
                        </div>
                        <div className="mx-auto h-4 w-px bg-white/15" aria-hidden="true" />
                        <div className="h-[68px]">
                            <Node
                                name="WS Server"
                                subtitle="exness-ws"
                                href="https://github.com/pryxnsu/exness-ws"
                                icon={<Radio className="size-4" aria-hidden="true" />}
                            />
                        </div>
                        <div className="mx-auto h-4 w-px bg-white/15" aria-hidden="true" />
                        <div className="h-[68px]">
                            <Node
                                name="Frontend"
                                subtitle="tradex-frontend"
                                href="https://github.com/pryxnsu/tradex-frontend"
                                icon={<Monitor className="size-4" aria-hidden="true" />}
                            />
                        </div>
                        <div className="mx-auto py-1 font-mono text-[10px] tracking-wider text-[#6E7480] uppercase">
                            ↕ REST / OAuth
                        </div>
                        <div className="h-[68px]">
                            <Node
                                name="HTTP API"
                                subtitle="exness-http-server"
                                href="https://github.com/pryxnsu/exness-http-server"
                                icon={<Server className="size-4" aria-hidden="true" />}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

'use client';

import { useRef, useState } from 'react';
import { Activity, CheckCircle2, Radio, Server, ShieldCheck } from 'lucide-react';

interface LogEntry {
    id: string;
    status: string;
    symbol: string;
    payload: string;
    ok: boolean;
}

const INITIAL_LOGS: LogEntry[] = [
    {
        id: 'tx_918a',
        status: 'HTTP 200',
        symbol: 'BTC/USD',
        payload: '{ "orderId": "ord_74a1c", "side": "BUY", "status": "OPEN" }',
        ok: true,
    },
    {
        id: 'tx_917f',
        status: 'WS TICK',
        symbol: 'EUR/USD',
        payload: '{ "bid": 1.04218, "ask": 1.04231, "channel": "ticker" }',
        ok: true,
    },
    {
        id: 'tx_917c',
        status: 'HTTP 200',
        symbol: 'XAU/USD',
        payload: '{ "orderId": "ord_74a0b", "action": "CLOSE", "settled": true }',
        ok: true,
    },
    {
        id: 'tx_9179',
        status: 'HTTP 400',
        symbol: 'NVDA',
        payload: '{ "error": "INSUFFICIENT_MARGIN", "rolledBack": true }',
        ok: false,
    },
];

const LIFECYCLE_EVENTS = [
    {
        badge: 'Ingested',
        badgeClass: 'border-[#00B8CC]/25 bg-[#00B8CC]/10 text-[#67E8F9]',
        icon: Activity,
        service: 'exness-layer',
        detail: 'Normalized Alpaca quote published to',
        chip: 'Redis Pub/Sub',
    },
    {
        badge: 'Broadcast',
        badgeClass: 'border-[#27A644]/25 bg-[#27A644]/10 text-[#68CC58]',
        icon: Radio,
        service: 'exness-ws',
        detail: 'Pushed live bid/ask tick frame to',
        chip: 'WebSocket client',
    },
    {
        badge: 'Validated',
        badgeClass: 'border-[#D4B144]/25 bg-[#D4B144]/10 text-[#F0BF00]',
        icon: ShieldCheck,
        service: 'exness-http-server',
        detail: 'Checked balance, leverage, and margin in',
        chip: 'Single transaction',
    },
    {
        badge: 'Committed',
        badgeClass: 'border-[#5E6AD2]/30 bg-[#5E6AD2]/15 text-[#A5B4FC]',
        icon: CheckCircle2,
        service: 'TradeX',
        detail: 'Synchronized blotter, equity, and',
        chip: 'Lightweight Charts',
    },
];

const TEST_MODES = [
    { label: 'OPEN ORDER', symbol: 'BTC/USD', payload: '{ "side": "BUY", "volume": 0.25, "status": "COMMITTED" }', ok: true },
    { label: 'CLOSE ORDER', symbol: 'EUR/USD', payload: '{ "action": "CLOSE", "rolledBack": false, "settled": true }', ok: true },
    { label: 'MARGIN GUARD', symbol: 'XAU/USD', payload: '{ "error": "INSUFFICIENT_MARGIN", "rolledBack": true }', ok: false },
];

export default function FeaturesSection() {
    const logSeqRef = useRef(918);
    const [modeIdx, setModeIdx] = useState(0);
    const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);

    function fireEvent() {
        const mode = TEST_MODES[modeIdx];
        logSeqRef.current += 1;
        const next: LogEntry = {
            id: `tx_${logSeqRef.current.toString(16)}`,
            status: mode.ok ? 'HTTP 200' : 'HTTP 400',
            symbol: mode.symbol,
            payload: mode.payload,
            ok: mode.ok,
        };
        setLogs((prev) => [next, ...prev.slice(0, 3)]);
    }

    return (
        <section id="proof" className="scroll-mt-20 border-t border-white/[0.08] py-24 sm:py-32">
            <div className="mx-auto max-w-[1160px] px-6">
                {/* Two-tone heading */}
                <div className="max-w-2xl">
                    <h2 className="text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[#F7F8F8] sm:text-[34px]">
                        Built like real infrastructure.
                        <br />
                        <span className="text-[#8A8F98]">
                            Zero polling, atomic state, clean event flow.
                        </span>
                    </h2>
                </div>

                {/* Resend-style 2-column fading proof cards */}
                <div className="scroll-reveal mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Left Card: Interactive Execution / Log Console */}
                    <article className="tx-top-specular overflow-hidden rounded-t-2xl border-x border-t border-white/[0.09] bg-[#0B0C0E] p-6 sm:p-7">
                        <div className="flex items-center gap-2 text-[#8A8F98]">
                            <Server className="size-4 text-[#F7F8F8]" aria-hidden="true" />
                            <h3 className="text-[16px] font-medium text-[#F7F8F8]">
                                Atomic execution logs
                            </h3>
                        </div>
                        <p className="mt-2 max-w-md text-[14px] leading-[1.6] text-[#8A8F98]">
                            Every order validates margin and leverage inside a single transaction—
                            committing cleanly or rolling back on conflict.
                        </p>

                        {/* Interactive pill bar */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.09] bg-[#08090A] p-1.5">
                            <div className="flex flex-wrap items-center gap-1">
                                {TEST_MODES.map((m, idx) => (
                                    <button
                                        key={m.label}
                                        type="button"
                                        onClick={() => setModeIdx(idx)}
                                        className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                                            idx === modeIdx
                                                ? 'bg-white/[0.1] text-[#F7F8F8]'
                                                : 'text-[#8A8F98] hover:text-[#F7F8F8]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={fireEvent}
                                className="cursor-pointer rounded-lg bg-[#E5E5E6] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#08090A] transition-colors hover:bg-white"
                            >
                                Simulate
                            </button>
                        </div>

                        {/* Fading monospace log stream */}
                        <div className="tx-fade-bottom mt-4 space-y-2 pb-6 font-mono text-[11.5px]">
                            {logs.map((log) => (
                                <div
                                    key={log.id}
                                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span
                                            className={`font-medium ${
                                                log.ok ? 'text-[#68CC58]' : 'text-[#EB5757]'
                                            }`}
                                        >
                                            {log.status}
                                        </span>
                                        <span className="text-[10.5px] text-[#8A8F98]">
                                            {log.symbol} · {log.id}
                                        </span>
                                    </div>
                                    <div className="mt-1 truncate text-[11px] text-[#CBD5E1]/80">
                                        {log.payload}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </article>

                    {/* Right Card: Resend-style Vertical Event Lifecycle Spine */}
                    <article className="tx-top-specular overflow-hidden rounded-t-2xl border-x border-t border-white/[0.09] bg-[#0B0C0E] p-6 sm:p-7">
                        <div className="flex items-center gap-2 text-[#8A8F98]">
                            <Radio className="size-4 text-[#F7F8F8]" aria-hidden="true" />
                            <h3 className="text-[16px] font-medium text-[#F7F8F8]">
                                End-to-end event lifecycle
                            </h3>
                        </div>
                        <p className="mt-2 max-w-md text-[14px] leading-[1.6] text-[#8A8F98]">
                            From upstream market tick to rendered chart candle, each service owns a
                            single deterministic handoff.
                        </p>

                        <ol className="tx-fade-bottom relative mt-7 space-y-5 pb-8 pl-1">
                            {/* Vertical spine line */}
                            <span
                                aria-hidden="true"
                                className="absolute top-4 bottom-4 left-[19px] w-px bg-white/[0.09]"
                            />

                            {LIFECYCLE_EVENTS.map((ev) => {
                                const Icon = ev.icon;
                                return (
                                    <li key={ev.badge} className="relative flex items-start gap-4">
                                        <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#111316] text-[#F7F8F8]">
                                            <Icon className="size-3.5" aria-hidden="true" />
                                        </span>
                                        <div className="min-w-0 flex-1 pt-0.5">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span
                                                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${ev.badgeClass}`}
                                                >
                                                    {ev.badge}
                                                </span>
                                                <span className="font-mono text-[11px] text-[#8A8F98]">
                                                    {ev.service}
                                                </span>
                                            </div>
                                            <p className="mt-1.5 text-[13px] text-[#8A8F98]">
                                                {ev.detail}{' '}
                                                <span className="rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[11px] text-[#F7F8F8]">
                                                    {ev.chip}
                                                </span>
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </article>
                </div>
            </div>
        </section>
    );
}

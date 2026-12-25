import type { Metadata } from 'next';
import { Geist, Geist_Mono, Oswald } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

const oswald = Oswald({
    variable: '--font-oswald',
    subsets: ['latin'],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tradex.priyanshu.me';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'TradeX | Real-Time Distributed Trading Platform',
        template: '%s · TradeX',
    },
    description:
        'Live WebSocket market streaming, Redis Pub/Sub fan-out, TradingView Lightweight Charts, and atomic order execution across four decoupled services.',
    keywords: [
        'TradeX',
        'trading platform',
        'real-time streaming',
        'WebSockets',
        'Redis Pub/Sub',
        'Lightweight Charts',
        'Next.js',
        'Hono',
        'distributed systems',
    ],
    authors: [{ name: 'Priyanshu Kumar', url: 'https://priyanshu.me' }],
    creator: 'Priyanshu Kumar',
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: '/',
        siteName: 'TradeX',
        title: 'TradeX | Real-Time Markets, Executed Atomically',
        description:
            'Live WebSocket quotes, Redis Pub/Sub streaming, and transactional order execution across four decoupled services.',
        images: [
            {
                url: '/og-image.webp',
                width: 2000,
                height: 1166,
                alt: 'TradeX — Real-time distributed trading platform preview',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'TradeX | Real-Time Markets, Executed Atomically',
        description:
            'Live WebSocket quotes, Redis Pub/Sub streaming, and transactional order execution across four decoupled services.',
        creator: '@pryxnsu',
        images: ['/og-image.webp'],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} antialiased`}
                suppressHydrationWarning
            >
                {children}
                <Toaster />
            </body>
        </html>
    );
}

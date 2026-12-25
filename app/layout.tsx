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

export const metadata: Metadata = {
    title: 'TradeX — Real-Time Distributed Trading Platform',
    description:
        'A full-stack portfolio project featuring live WebSocket market streaming, Redis Pub/Sub fan-out, atomic order execution, and TradingView Lightweight Charts.',
    openGraph: {
        title: 'TradeX — Real-Time Distributed Trading Platform',
        description:
            'Live market streaming, interactive charting, and atomic order execution across four decoupled services.',
        type: 'website',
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

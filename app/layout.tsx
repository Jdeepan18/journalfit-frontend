import type { Metadata } from 'next';
import './globals.css';
import AnalyticsProvider from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
    title: 'JournalFit AI — Find the Right Journal for Your Research',
    description: 'AI-assisted journal recommendations based on scope match, impact metrics, and publication practicality. Find the top 5 most suitable journals for your manuscript in seconds.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@100..900&display=swap" rel="stylesheet" />
            </head>
            <body>
                <AnalyticsProvider />
                {children}
            </body>
        </html>
    );
}

'use client';

import { useReportWebVitals } from 'next/web-vitals';
import { useEffect } from 'react';

/**
 * AnalyticsProvider
 * A lightweight production-ready component for tracking engagement and performance.
 * Plug in your preferred provider here (e.g. Vercel, PostHog, Google).
 */
export default function AnalyticsProvider() {
    useReportWebVitals((metric) => {
        // In production, send these to your analytics endpoint
        if (process.env.NODE_ENV === 'production') {
            console.log('Performance Metric:', metric);
        }
    });

    useEffect(() => {
        // Page view tracking logic goes here
        if (process.env.NODE_ENV === 'production') {
            console.log('JournalFit Production: Page View Logged');
        }
    }, []);

    return null;
}

'use client';

import { useState } from 'react';
import InputForm from '@/components/InputForm';
import Results from '@/components/Results';
import { SearchState, JournalResult } from '@/types';

type ViewState = 'home' | 'loading' | 'results' | 'error';

export default function Home() {
    const [view, setView] = useState<ViewState>('home');
    const [journals, setJournals] = useState<JournalResult[]>([]);
    const [totalAnalyzed, setTotalAnalyzed] = useState(0);
    const [error, setError] = useState('');
    const [lastSearch, setLastSearch] = useState<SearchState | null>(null);

    const handleSearch = async (formData: SearchState) => {
        setView('loading');
        setError('');
        setLastSearch(formData);

        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

        try {
            const response = await fetch(`${apiUrl}/recommend`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.detail || 'Recommendation failed.');
            }

            const data = await response.json();
            setJournals(data.journals);
            setTotalAnalyzed(data.total_analyzed);
            setView('results');
        } catch (err: unknown) {
            const errMsg = err instanceof Error ? err.message : 'Cannot connect to backend. Ensure the server is running on port 8000.';
            setError(errMsg);
            setView('error');
        }
    };

    const handleReset = () => {
        setView('home');
        setJournals([]);
        setError('');
    };

    return (
        <div className="min-h-screen flex flex-col font-sans">
            {/* Premium Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center shadow-sm">
                <div className="container-wide w-full px-6 flex items-center justify-between">
                    <div
                        className="flex items-center gap-2.5 cursor-pointer group"
                        onClick={handleReset}
                        role="button"
                        tabIndex={0}
                    >
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h1 className="text-lg font-bold text-slate-900 tracking-tight">
                            Journal<span className="text-blue-600">Fit</span> AI
                        </h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="hidden md:inline-block text-[11px] font-black uppercase tracking-widest text-slate-400">
                            Academic Production
                        </span>
                        <div className="h-4 w-px bg-slate-200" />
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-tighter">
                            Beta 2.0
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1">
                {(view === 'home' || view === 'loading' || view === 'error') && (
                    <div className="container px-6">
                        {/* Elegant Hero */}
                        <div className="py-16 md:py-24 text-center space-y-6 animate-fade-in">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100/80 rounded-full text-slate-500 font-bold text-[10px] uppercase tracking-widest border border-slate-200 mx-auto">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                Intelligent Manuscript Matching
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                                Engineering the perfect <br />
                                <span className="text-blue-600">Publication Match.</span>
                            </h2>
                            <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-500 font-medium leading-relaxed">
                                Transform your research scope into high-impact publications. Our neural scoring engine maps your abstract against 10,000+ indexed aims.
                            </p>
                        </div>

                        {/* Error Context */}
                        {view === 'error' && (
                            <div className="max-w-3xl mx-auto mb-10 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-4 text-red-800 animate-fade-in shadow-sm">
                                <div className="p-2 bg-red-100 rounded-lg">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-sm">System Error</p>
                                    <p className="text-xs opacity-75">{error}</p>
                                </div>
                                <button onClick={handleReset} className="px-4 py-2 bg-white rounded-lg text-xs font-bold border border-red-100 hover:bg-red-50 transition-colors">Dismiss</button>
                            </div>
                        )}

                        {/* Search Interface Container */}
                        <div className="max-w-4xl mx-auto pb-20">
                            <InputForm
                                onSubmit={handleSearch}
                                isLoading={view === 'loading'}
                                initialValues={lastSearch}
                            />
                        </div>
                    </div>
                )}

                {view === 'results' && (
                    <div className="container-wide py-10 px-6">
                        <Results
                            journals={journals}
                            totalAnalyzed={totalAnalyzed}
                            onReset={handleReset}
                            searchInfo={lastSearch!}
                        />
                    </div>
                )}
            </main>

            {/* Academic Footer */}
            <footer className="bg-slate-50 border-t border-slate-100 py-12 md:py-16 mt-auto">
                <div className="container text-center space-y-4 px-6">
                    <p className="text-[13px] font-medium text-slate-400 leading-relaxed max-w-lg mx-auto">
                        JournalFit AI utilizes proprietary scoring models to evaluate thematic alignment.
                        Always refer to the official Journal Instructions for Authors before submission.
                    </p>
                    <div className="flex items-center justify-center gap-6 pt-4 grayscale opacity-40">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">IEEE</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Optica</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Elsevier</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Springer</div>
                    </div>

                    <div className="pt-8 flex flex-col items-center gap-3">
                        <a
                            href="mailto:feedback@journalfit.ai?subject=JournalFit%20Feedback"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-blue-200 transition-all shadow-sm"
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                            Submit Feedback
                        </a>
                        <p className="text-[11px] text-slate-400">
                            &copy; 2026 JournalFit AI · Optimized for Academic Excellence
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

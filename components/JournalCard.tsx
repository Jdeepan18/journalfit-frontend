'use client';

import { useState, memo } from 'react';
import { JournalResult } from '@/types';
import { ExternalLink, ChevronDown, ChevronUp, BookOpen, Quote, Target, Calendar, Fingerprint } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Props {
    journal: JournalResult;
    rank: number;
}

function getQuartileBadge(q: string) {
    const base = "badge-quartile flex items-center gap-1";
    switch (q) {
        case 'Q1': return cn(base, "bg-emerald-50 text-emerald-700 border border-emerald-200/50");
        case 'Q2': return cn(base, "bg-blue-50 text-blue-700 border border-blue-200/50");
        case 'Q3': return cn(base, "bg-amber-50 text-amber-700 border border-amber-200/50");
        default: return cn(base, "bg-slate-50 text-slate-600 border border-slate-200/50");
    }
}

function getStrategyTag(tag: string) {
    const base = "text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full border";
    if (tag === 'Strong target') return cn(base, "bg-emerald-100/50 text-emerald-700 border-emerald-200");
    if (tag === 'Ambitious target') return cn(base, "bg-blue-100/50 text-blue-700 border-blue-200");
    return cn(base, "bg-slate-100/50 text-slate-600 border-slate-200");
}

function JournalCard({ journal, rank }: Props) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="premium-card relative overflow-hidden animate-fade-in mb-4 group">
            {/* Suitability Overlay Bar */}
            <div
                className="absolute top-0 left-0 h-1 bg-blue-600 transition-all duration-700 ease-out"
                style={{ width: `${journal.suitability_score}%` }}
            />

            <div className="p-5 md:p-8">
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                    <div className="space-y-1.5 flex-1 min-width-0">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-slate-400 font-mono">#{rank.toString().padStart(2, '0')}</span>
                            <div className={getStrategyTag(journal.strategy_tag)}>{journal.strategy_tag}</div>
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                            <a
                                href={journal.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 group/link"
                            >
                                {journal.name}
                                <ExternalLink size={16} className="opacity-20 group-hover/link:opacity-100 transition-opacity text-blue-600" />
                            </a>
                        </h2>
                        <p className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                            <Fingerprint size={14} className="opacity-40" />
                            {journal.publisher}
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between md:flex-col md:items-end gap-2 p-3 md:p-0 rounded-lg bg-slate-50 md:bg-transparent">
                        <div className="text-center md:text-right">
                            <div className="text-2xl md:text-4xl font-black text-blue-700 leading-none">
                                {journal.suitability_score}<span className="text-sm md:text-lg font-bold opacity-60">%</span>
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600/60 mt-1">Suitability</div>
                        </div>
                    </div>
                </div>

                {/* Performance Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden mb-6">
                    <div className="bg-white p-4 flex flex-col items-center justify-center text-center">
                        <div className="text-lg font-black text-slate-900 leading-tight italic font-serif">
                            {journal.impact_factor.toFixed(1)}
                        </div>
                        <div className="text-[9px] font-bold uppercase tracking-tight text-slate-400">Impact Factor</div>
                    </div>
                    <div className="bg-white p-4 flex flex-col items-center justify-center text-center">
                        <div className={getQuartileBadge(journal.quartile)}>
                            <Target size={10} />
                            {journal.quartile}
                        </div>
                        <div className="text-[9px] font-bold uppercase tracking-tight text-slate-400 mt-1">Journal Rank</div>
                    </div>
                    <div className="bg-white p-4 flex flex-col items-center justify-center text-center">
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-1">
                            <Calendar size={14} className="text-slate-400" />
                            ~{journal.avg_review_days}d
                        </div>
                        <div className="text-[9px] font-bold uppercase tracking-tight text-slate-400 mt-0.5">Avg Review</div>
                    </div>
                    <div className="bg-white p-4 flex flex-col items-center justify-center text-center">
                        <div className="text-sm font-bold text-slate-900">
                            {journal.frequency}
                        </div>
                        <div className="text-[9px] font-bold uppercase tracking-tight text-slate-400 mt-0.5">Frequency</div>
                    </div>
                </div>

                {/* Match Insight */}
                <div className="bg-blue-50/40 rounded-xl p-5 border border-blue-100/50">
                    <div className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0 text-blue-500">
                            <Quote size={16} fill="currentColor" className="opacity-20" />
                        </div>
                        <p className="text-sm leading-relaxed text-slate-700 italic">
                            {journal.scope_explanation}
                        </p>
                    </div>
                </div>

                {/* Expandable Section */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center justify-between w-full text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors py-2 group/expand"
                    >
                        <span className="flex items-center gap-2">
                            <BookOpen size={14} />
                            {isExpanded ? 'Hide Technical Details' : 'View Aims, Scope & Sample Papers'}
                        </span>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} className="group-hover/expand:translate-y-0.5 transition-transform" />}
                    </button>

                    {isExpanded && (
                        <div className="mt-4 space-y-6 animate-fade-in">
                            <div className="space-y-2">
                                <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Official Aims & Scope</h4>
                                <div className="text-[13px] text-slate-600 leading-relaxed font-serif bg-slate-50/50 p-4 rounded-lg border border-slate-100">
                                    {journal.aims}
                                </div>
                            </div>

                            {journal.sample_paper && (
                                <div className="space-y-2">
                                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Contextual Validation (Sample Paper)</h4>
                                    <div className="flex items-start gap-3 p-4 bg-emerald-50/30 rounded-lg border border-emerald-100/50">
                                        <BookOpen size={16} className="mt-0.5 text-emerald-600 opacity-60" />
                                        <p className="text-sm font-medium text-emerald-900 leading-snug">
                                            "{journal.sample_paper}"
                                        </p>
                                    </div>
                                    <p className="text-[10px] text-slate-400 pl-7 font-medium">
                                        Similar to your research area — verifying thematic alignment.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default memo(JournalCard);

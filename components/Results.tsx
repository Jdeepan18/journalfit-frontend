'use client';

import { useState, memo } from 'react';
import { JournalResult, SearchState } from '@/types';
import JournalCard from './JournalCard';
import { ArrowLeft, Database, Award, Filter, RefreshCcw } from 'lucide-react';

interface Props {
    journals: JournalResult[];
    totalAnalyzed: number;
    onReset: () => void;
    searchInfo: SearchState;
}

function Results({ journals, totalAnalyzed, onReset, searchInfo }: Props) {
    const [showMore, setShowMore] = useState(false);

    const top5 = journals.slice(0, 5);
    const more = journals.slice(5);
    const hasMore = more.length > 0;

    return (
        <div className="animate-fade-in pb-20">
            {/* Header / Navigation */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <button
                    onClick={onReset}
                    className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-blue-600 transition-colors group w-fit"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Search
                </button>

                {/* Stats summary */}
                <div className="flex flex-wrap items-center gap-3 md:gap-6 bg-white border border-slate-100 rounded-full px-5 py-2.5 shadow-sm">
                    <div className="flex items-center gap-2">
                        <Database size={14} className="text-blue-500" />
                        <span className="text-xs font-bold text-slate-700">{totalAnalyzed} Journals Analysed</span>
                    </div>
                    <div className="hidden sm:block w-px h-4 bg-slate-100" />
                    <div className="flex items-center gap-2">
                        <Award size={14} className="text-emerald-500" />
                        <span className="text-xs font-bold text-slate-700">Top Recommendations</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Main Results Column */}
                <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center justify-between mb-4 px-1">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            Validated Results
                            <span className="text-sm font-medium text-slate-400">({top5.length})</span>
                        </h2>
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            {searchInfo.area}
                        </div>
                    </div>

                    <section aria-label="Top Recommendations">
                        {top5.map((journal, idx) => (
                            <JournalCard key={journal.name} journal={journal} rank={idx + 1} />
                        ))}
                    </section>

                    {/* More Journals Section */}
                    {hasMore && (
                        <div className="mt-10">
                            <button
                                onClick={() => setShowMore(!showMore)}
                                className="w-full flex items-center justify-center gap-2 py-4 border-2 border-dashed border-slate-200 rounded-xl text-sm font-bold text-slate-400 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50/30 transition-all group"
                            >
                                <RefreshCcw size={16} className={showMore ? "rotate-180 transition-transform" : "group-hover:rotate-45 transition-transform"} />
                                {showMore ? "Hide Additional Findings" : `Discover ${more.length} More Potential Matches`}
                            </button>

                            {showMore && (
                                <section className="mt-6 space-y-4 animate-fade-in" aria-label="Secondary Recommendations">
                                    <p className="text-[13px] font-medium text-slate-400 mb-6 px-1 italic">
                                        These additional journals showed qualified alignment with your abstract but ranked slightly lower on impact or review frequency.
                                    </p>
                                    {more.map((journal, idx) => (
                                        <JournalCard key={journal.name} journal={journal} rank={idx + 6} />
                                    ))}
                                </section>
                            )}
                        </div>
                    )}
                </div>

                {/* Sidebar Filter Summary */}
                <aside className="lg:col-span-4 sticky top-24 space-y-6">
                    <div className="premium-card p-6 border-blue-100 bg-gradient-to-br from-white to-blue-50/30">
                        <div className="flex items-center gap-2 mb-6 text-blue-600">
                            <Filter size={16} />
                            <h3 className="text-xs font-black uppercase tracking-widest">Selected Parameters</h3>
                        </div>

                        <div className="space-y-5">
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Manuscript Title</p>
                                <p className="text-sm font-medium text-slate-800 leading-snug">{searchInfo.title || 'Untitled Research'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Research Domain</p>
                                <p className="text-sm font-bold text-blue-700">{searchInfo.area}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Article Type</p>
                                    <p className="text-[13px] font-semibold text-slate-700">{searchInfo.article_type}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Optimization</p>
                                    <p className="text-[13px] font-semibold text-slate-700">{searchInfo.priority}</p>
                                </div>
                            </div>
                            {searchInfo.keywords && (
                                <div className="space-y-1 pt-2">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-2">Keywords</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {searchInfo.keywords.split(',').map(kw => (
                                            <span key={kw} className="text-[11px] font-bold px-2 py-0.5 bg-white border border-slate-100 rounded text-slate-600">
                                                {kw.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <button
                                onClick={onReset}
                                className="w-full py-3 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-lg shadow-slate-200"
                            >
                                New Analysis
                            </button>
                        </div>
                    </div>

                    <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-lg">
                        <p className="text-[11px] text-emerald-800 font-medium leading-relaxed">
                            <strong>Note:</strong> Suitability scores are generated by matching semantic signals in your title/area against recent publication aims.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default memo(Results);

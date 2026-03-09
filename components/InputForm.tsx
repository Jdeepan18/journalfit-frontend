'use client';

import { useState, FormEvent, memo } from 'react';
import { SearchState } from '@/types';
import { Search, Info, Settings2, BookOpen } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Props {
    onSubmit: (data: SearchState) => void;
    isLoading: boolean;
    initialValues?: SearchState | null;
}

const ARTICLE_TYPES = [
    { value: 'Any', label: 'Any Type' },
    { value: 'Scientific', label: 'Scientific' },
    { value: 'Review', label: 'Review' },
    { value: 'Computational', label: 'Computational' },
    { value: 'Experimental', label: 'Experimental' },
];

const PRIORITY_OPTIONS = [
    { value: 'Balanced', label: 'Balanced' },
    { value: 'Fast publication', label: 'Fast publication' },
    { value: 'High impact', label: 'High impact' },
    { value: 'Easy acceptance', label: 'Easy acceptance' },
    { value: 'Highly indexed', label: 'Highly indexed' },
];

function InputForm({ onSubmit, isLoading, initialValues }: Props) {
    const [title, setTitle] = useState(initialValues?.title ?? '');
    const [area, setArea] = useState(initialValues?.area ?? '');
    const [keywords, setKeywords] = useState(initialValues?.keywords ?? '');
    const [priority, setPriority] = useState(initialValues?.priority ?? 'Balanced');
    const [articleType, setArticleType] = useState(initialValues?.article_type ?? 'Scientific');

    const canSubmit = area.trim().length > 0 && !isLoading;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!canSubmit) return;
        onSubmit({ title, area, keywords, priority, article_type: articleType });
    };

    return (
        <div className="animate-fade-in">
            <form onSubmit={handleSubmit} className="premium-card p-6 md:p-10 space-y-8">

                {/* Section Header */}
                <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                        <Search size={20} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">Identify Target Journals</h2>
                        <p className="text-sm text-slate-500">Provide your research abstract details for high-fidelity matching.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {/* Research Title — Primary Optional */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2" htmlFor="research-title">
                            <BookOpen size={14} />
                            Manuscript Title
                            <span className="font-normal capitalize opacity-60">(Optional)</span>
                        </label>
                        <input
                            id="research-title"
                            type="text"
                            className="input-field py-4 text-base"
                            placeholder="Enter the working title of your manuscript..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Research Area — Mandatory Focal Point */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2" htmlFor="research-area">
                                <Info size={14} className="text-blue-500" />
                                Research Area
                                <span className="text-blue-600">*</span>
                            </label>
                            <input
                                id="research-area"
                                type="text"
                                className="input-field ring-blue-500/5"
                                placeholder="e.g. Biomedical Optics, Oncology, Physics..."
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                                disabled={isLoading}
                                required
                            />
                        </div>

                        {/* Article Type */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2" htmlFor="article-type">
                                <Settings2 size={14} />
                                Article Type
                            </label>
                            <select
                                id="article-type"
                                className="input-field cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20aria-hidden%3D%22true%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2010%206%22%3E%3Cpath%20stroke%3D%22%236B7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m1%201%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat pr-10"
                                value={articleType}
                                onChange={(e) => setArticleType(e.target.value)}
                                disabled={isLoading}
                            >
                                {ARTICLE_TYPES.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        {/* Keywords */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2" htmlFor="research-keywords">
                                Keywords
                            </label>
                            <input
                                id="research-keywords"
                                type="text"
                                className="input-field"
                                placeholder="Separated by commas (e.g. OCT, spectroscopy)"
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        {/* Priority */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2" htmlFor="pub-priority">
                                Result Optimization
                            </label>
                            <select
                                id="pub-priority"
                                className="input-field cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20aria-hidden%3D%22true%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2010%206%22%3E%3Cpath%20stroke%3D%22%236B7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m1%201%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat pr-10"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                disabled={isLoading}
                            >
                                {PRIORITY_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        className="btn-primary w-full md:w-auto min-w-[240px]"
                        disabled={!canSubmit}
                    >
                        {isLoading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Analyzing Database...
                            </>
                        ) : (
                            <>
                                <Search size={18} />
                                Find Suitable Journals
                            </>
                        )}
                    </button>
                    <p className="mt-4 text-[11px] text-slate-400 text-center md:text-left">
                        Our AI analyzes thousands of data points across indexing, impact, and aim matching.
                    </p>
                </div>
            </form>
        </div>
    );
}

export default memo(InputForm);

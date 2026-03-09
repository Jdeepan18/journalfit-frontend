'use client';

export default function LoadingSkeleton() {
    return (
        <div className="space-y-6" aria-label="Analyzing journal data" aria-live="polite">
            {[1, 2, 3].map((i) => (
                <div key={i} className="premium-card p-6 md:p-8 animate-pulse">
                    <div className="flex justify-between items-start mb-6">
                        <div className="space-y-3 flex-1">
                            <div className="flex items-center gap-3">
                                <div className="h-4 w-20 bg-slate-100 rounded" />
                                <div className="h-4 w-32 bg-slate-100 rounded-full" />
                            </div>
                            <div className="h-8 w-3/4 bg-slate-100 rounded" />
                            <div className="h-4 w-1/4 bg-slate-100 rounded" />
                        </div>
                        <div className="h-16 w-24 bg-slate-100 rounded-xl" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {[1, 2, 3, 4].map(j => (
                            <div key={j} className="h-16 bg-slate-50 border border-slate-100 rounded-lg" />
                        ))}
                    </div>

                    <div className="space-y-2">
                        <div className="h-4 w-full bg-slate-50 rounded" />
                        <div className="h-4 w-5/6 bg-slate-50 rounded" />
                    </div>
                </div>
            ))}
        </div>
    );
}

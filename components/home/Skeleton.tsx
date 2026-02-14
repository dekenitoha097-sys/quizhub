import React from 'react';

export default function Skeleton() {
    return (
        <div className="w-full h-auto bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow animate-pulse border border-slate-200 dark:border-slate-700">

            {/* Header skeleton */}
            <div className="h-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center relative">
                <div className="w-12 h-12 bg-white/20 rounded-xl" />
                <div className="absolute top-3 right-3 w-16 h-6 bg-black/10 rounded-lg"></div>
            </div>

            {/* Content skeleton */}
            <div className="p-5 space-y-3">
                <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                <div className="h-3 bg-slate-100 dark:bg-slate-600 rounded w-1/2"></div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
                    <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16"></div>
                </div>
            </div>
        </div>
    );
}

import React from 'react';
import { Brain, Eye, Clock, Star } from 'lucide-react';
import { Quiz } from '@/lib/type';
import Link from 'next/link';

type Props = {
    quiz: Quiz,
    quizKey: number
}

export default function QuizCard({ quiz, quizKey }: Props) {

    function timeSince(dateString: string) {
        const date = new Date(dateString);
        const now = new Date();
        const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        const intervals = [
            { label: 'année', seconds: 31536000 },
            { label: 'mois', seconds: 2592000 },
            { label: 'jour', seconds: 86400 },
            { label: 'heure', seconds: 3600 },
            { label: 'minute', seconds: 60 },
        ];

        for (const interval of intervals) {
            const count = Math.floor(seconds / interval.seconds);
            if (count > 0) {
                return `Il y a ${count} ${interval.label}${count > 1 ? 's' : ''}`;
            }
        }

        return 'À l\'instant';
    }

    // Professional gradient colors - no more random colors
    const gradientColors = [
        { from: '#667eea', to: '#764ba2' }, // Purple/Indigo
        { from: '#f093fb', to: '#f5576c' }, // Pink/Coral
        { from: '#4facfe', to: '#00f2fe' }, // Blue/Cyan
        { from: '#43e97b', to: '#38f9d7' }, // Green/Teal
        { from: '#fa709a', to: '#fee140' }, // Pink/Yellow
        { from: '#a8edea', to: '#fed6e3' }, // Mint/Pink
        { from: '#ff9a9e', to: '#fecfef' }, // Rose
        { from: '#ffecd2', to: '#fcb69f' }, // Peach
    ];

    // Use quizKey to deterministically assign a gradient
    const colorSet = gradientColors[quizKey % gradientColors.length];

    async function vueIncrement(id: string) {
        try {
            const res = await fetch("/api/quizs/updateVue", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });

            if (!res.ok) {
                throw new Error("Erreur lors de l'incrémentation des vues");
            }

            const data = await res.json();
            console.log("Vues mises à jour :", data.vues);
            return data.vues;
        } catch (error) {
            console.error("Erreur dans vueIncrement :", error);
            return null;
        }
    }

    const questionCount = Array.isArray(quiz.data) ? quiz.data.length : 0;

    return (
        <Link href={`/quiz/${quiz.id}`} onClick={() => vueIncrement(quiz.id)} className="group">
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-slate-800 max-w-sm relative font-sans h-full w-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border border-slate-200 dark:border-slate-700">
                {/* Professional gradient header */}
                <div
                    className="h-20 w-full flex justify-center items-center relative overflow-hidden"
                    style={{
                        background: `linear-gradient(135deg, ${colorSet.from}, ${colorSet.to})`,
                    }}
                >
                    {/* Decorative pattern overlay */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-20 h-20 rounded-full bg-white -translate-x-10 -translate-y-10"></div>
                        <div className="absolute bottom-0 right-0 w-16 h-16 rounded-full bg-white translate-x-8 translate-y-8"></div>
                    </div>
                    
                    {/* Quiz icon */}
                    <div className="relative z-10 bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                        <Brain className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Duration badge */}
                <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-md text-white text-xs font-medium rounded-lg px-2.5 py-1.5 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {questionCount} questions
                </div>

                {/* Card content */}
                <div className="p-4">
                    <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {quiz.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-xs mb-4 flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className='font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent'>
                            QuizHub
                        </span> 
                        <span className="text-slate-400">·</span> 
                        {timeSince(quiz.createAt)}
                    </p>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                            <Eye className="w-4 h-4" />
                            <span>{quiz.vues} vue{quiz.vues !== 1 ? 's' : ''}</span>
                        </div>
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                quiz.dificult === "Facile"
                                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                                    : quiz.dificult === "Moyen"
                                        ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                        : quiz.dificult === "Difficile"
                                            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                            }`}
                        >
                            {quiz.dificult}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

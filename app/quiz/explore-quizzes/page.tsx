'use client'
import { useState, useEffect } from "react";
import { Quiz } from "@/lib/type";
import ShowQuiz from "@/components/home/quizDetails/ShowQuiz";
import { Sparkles, ChevronDown, X } from "lucide-react";


const QuizExplore = () => {
    const [quizs, setQuizs] = useState<Quiz[]>([]);
    const [isLoading, setIsloading] = useState<boolean>(false);
    const [showHint, setShowHint] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        async function get_quizs() {
            setIsloading(true);
            try {
                const res = await fetch("/api/quizs");
                const data: Quiz[] = await res.json();

                const parsedQuizs: Quiz[] = data.map((quiz) => ({
                    ...quiz,
                    data: typeof quiz.data === 'string' ? JSON.parse(quiz.data) : quiz.data,
                }));

                setQuizs(parsedQuizs);
            } catch (error) {
                console.error("Erreur fetch quizs:", error);
            } finally {
                setIsloading(false);
            }
        }
        get_quizs();
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                setSelectedIndex(prev => Math.min(prev + 1, quizs.length - 1));
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                setSelectedIndex(prev => Math.max(prev - 1, 0));
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [quizs.length]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-white/80 text-lg">Chargement des quiz...</p>
                </div>
            </div>
        );
    }

    if (quizs.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center">
                <div className="text-center text-white">
                    <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-xl font-semibold">Aucun quiz disponible</p>
                    <p className="text-white/70 mt-2">Revenez plus tard !</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex flex-col"
        >
            {/* Header */}
            <div className="pt-4 px-4">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-white text-xl font-bold">Explorez les Quiz</h1>
                            <p className="text-white/60 text-sm">{quizs.length} quiz disponibles</p>
                        </div>
                    </div>
                    
                    {/* Progress indicator */}
                    <div className="text-white/80 text-sm font-medium">
                        {selectedIndex + 1} / {quizs.length}
                    </div>
                </div>
            </div>

            {/* Hint message */}
            {showHint && (
                <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-bounce">
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg text-white/90 text-sm font-medium">
                        Utilisez les flèches du clavier pour naviguer
                    </div>
                    <ChevronDown className="w-5 h-5 text-white/60 mt-1" />
                    <button
                        onClick={() => setShowHint(false)}
                        className="mt-2 px-3 py-1 text-xs bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors flex items-center gap-1"
                    >
                        <X className="w-3 h-3" /> Fermer
                    </button>
                </div>
            )}

            {/* Quiz Carousel */}
            <div className="flex-1 flex items-center justify-center p-4">
                <div className="max-w-3xl w-full">
                    {/* Quiz title */}
                    <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-4 drop-shadow-lg">
                        {quizs[selectedIndex]?.title}
                    </h2>

                    {/* Quiz content */}
                    <ShowQuiz quiz={quizs[selectedIndex]} />
                    
                    {/* Navigation dots */}
                    <div className="flex justify-center gap-2 mt-6">
                        {quizs.slice(0, Math.min(10, quizs.length)).map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedIndex(idx)}
                                className={`w-2 h-2 rounded-full transition-all ${
                                    idx === selectedIndex 
                                        ? 'bg-white w-6' 
                                        : 'bg-white/30 hover:bg-white/50'
                                }`}
                            />
                        ))}
                        {quizs.length > 10 && (
                            <span className="text-white/50 text-sm ml-2">...</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom navigation */}
            <div className="p-4">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <button
                        onClick={() => setSelectedIndex(prev => Math.max(prev - 1, 0))}
                        disabled={selectedIndex === 0}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white rounded-lg transition-colors flex items-center gap-2"
                    >
                        ← Précédent
                    </button>
                    
                    <div className="flex gap-1">
                        {quizs.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedIndex(idx)}
                                className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
                                    idx === selectedIndex 
                                        ? 'bg-white text-indigo-900' 
                                        : 'bg-white/10 text-white/60 hover:bg-white/20'
                                }`}
                            >
                                {idx + 1}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => setSelectedIndex(prev => Math.min(prev + 1, quizs.length - 1))}
                        disabled={selectedIndex === quizs.length - 1}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white rounded-lg transition-colors flex items-center gap-2"
                    >
                        Suivant →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuizExplore;

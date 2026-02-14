'use client'
import {
    Search,
    Sparkles,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import Sm_Navbar from './Sm_sidebar';
import Account from './Account';
import CreateBtn from './CreateBtn';
import { Quiz } from '@/lib/type';
import Link from 'next/link';


const Navbar = () => {
    const [search, setSearch] = useState('');
    const [filtered, setFiltered] = useState<Quiz[]>([]);
    const [searchFocused, setSearchFocused] = useState(false);
    const [allQuizs, setAllQuizs] = useState<Quiz[]>([]);

    // Charger tous les quizs au montage du composant
    useEffect(() => {
        async function fetchQuizs() {
            try {
                const res = await fetch('/api/quizs');
                const data: Quiz[] = await res.json();
                const parsedQuizs = data.map((quiz) => ({
                    ...quiz,
                    data: typeof quiz.data === 'string' ? JSON.parse(quiz.data) : quiz.data,
                }));
                setAllQuizs(parsedQuizs);
            } catch (error) {
                console.error('Erreur fetch quizs:', error);
            }
        }
        fetchQuizs();
    }, []);

    const handleSearch = (value: string) => {
        setSearch(value);
        const result = allQuizs.filter((item) =>
            item.title.toLowerCase().includes(value.toLowerCase())
        );
        setFiltered(value.trim() === '' ? [] : result);
    };

    return (
        <div className="h-16 bg-gradient-to-b from-slate-800 to-slate-900 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 h-full">
                <div className="flex items-center justify-between h-full">
                    {/* Logo section */}
                    <div className="flex items-center gap-4">
                        <Sm_Navbar />
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl md:text-2xl font-bold text-white">
                                QuizHub
                            </span>
                        </div>
                    </div>

                    {/* Search bar - desktop */}
                    <div className="hidden md:flex flex-1 max-w-xl mx-8">
                        <div className={`relative w-full transition-all duration-300 ${
                            searchFocused ? 'scale-105' : ''
                        }`}>
                            <input
                                type="text"
                                className="w-full px-4 py-2.5 pl-11 bg-white/10 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white/20 transition-all text-white placeholder:text-white/50"
                                placeholder="Rechercher un quiz..."
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                onFocus={() => setSearchFocused(true)}
                                onBlur={() => setSearchFocused(false)}
                            />
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />

                            {filtered.length > 0 && (
                                <div className="absolute top-full mt-2 w-full bg-slate-800 rounded-xl shadow-xl border border-white/10 overflow-hidden z-50 max-h-80 overflow-y-auto">
                                    {filtered.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={`/quiz/${item.id}`}
                                            className="p-4 border-b border-white/10 hover:bg-white/5 cursor-pointer block transition-colors"
                                            onClick={() => {
                                                setSearch('');
                                                setFiltered([]);
                                            }}
                                        >
                                            <h3 className="font-semibold text-white">{item.title}</h3>
                                            <p className="text-sm text-white/50">{item.description || 'Quiz interactif'}</p>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right section */}
                    <div className="flex items-center gap-2">
                        <CreateBtn />
                        <Account />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Navbar;

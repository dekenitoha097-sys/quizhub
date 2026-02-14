'use client';

import { useState, ReactNode, useEffect } from 'react';
import Link from 'next/link';
import {
    Menu,
    Search,
    UserCircle,
    X,
    Sparkles,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Quiz } from '@/lib/type';



export default function Layout({ children }: { children: ReactNode }) {
    const [sidebarExpanded, setSidebarExpanded] = useState(false);
    const [search, setSearch] = useState('');
    const [filtered, setFiltered] = useState<Quiz[]>([]);
    const [showSearch, setShowSearch] = useState(false);
    const [allQuizs, setAllQuizs] = useState<Quiz[]>([]);
    const pathname = usePathname();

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

    const navItems = [
        { href: "/quiz", label: "Accueil" },
        { href: "/quiz/explore-quizzes", label: "Explorer" },
    ];

    return (
        <div className="flex min-h-screen">
            {/* Mobile sidebar */}
            <div
                className={`fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm transition-opacity md:hidden ${
                    sidebarExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => setSidebarExpanded(false)}
            >
                <div 
                    className={`fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 to-slate-800 shadow-xl transform transition-transform duration-300 ${
                        sidebarExpanded ? 'translate-x-0' : '-translate-x-full'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between p-4 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-bold text-white">QuizHub</span>
                        </div>
                        <button onClick={() => setSidebarExpanded(false)} className="text-white/70 hover:text-white">
                            <X size={24} />
                        </button>
                    </div>
                    <nav className="p-4 space-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`block px-4 py-3 rounded-xl transition-colors ${
                                    pathname === item.href 
                                        ? 'bg-indigo-600 text-white' 
                                        : 'text-slate-400 hover:bg-white/10 hover:text-white'
                                }`}
                                onClick={() => setSidebarExpanded(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1">
                {/* Navbar */}
                <nav className="sticky top-0 z-40 bg-gradient-to-b from-slate-800 to-slate-900 border-b border-white/10">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex items-center justify-between h-16">
                            {/* Mobile menu button */}
                            <button
                                className="md:hidden p-2 rounded-lg hover:bg-white/10"
                                onClick={() => setSidebarExpanded(true)}
                            >
                                <Menu size={24} className="text-white" />
                            </button>

                            {/* Logo - desktop */}
                            <div className="hidden md:flex items-center gap-3">
                                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-white">
                                    QuizHub
                                </span>
                            </div>

                            {/* Search bar - desktop */}
                            <div className="hidden md:flex flex-1 max-w-xl mx-8">
                                <div className="relative w-full">
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2.5 pl-11 bg-white/10 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white/20 transition-all text-white placeholder:text-white/50"
                                        placeholder="Rechercher un quiz..."
                                        value={search}
                                        onChange={(e) => handleSearch(e.target.value)}
                                    />
                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />

                                    {filtered.length > 0 && (
                                        <div className="absolute top-full mt-2 w-full bg-slate-800 rounded-xl shadow-xl border border-white/10 overflow-hidden z-50 max-h-80 overflow-y-auto">
                                            {filtered.map((item) => (
                                                <Link
                                                    key={item.id}
                                                    href={`/quiz/${item.id}`}
                                                    className="p-4 border-b border-white/10 hover:bg-white/5 cursor-pointer block"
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

                            {/* Mobile search toggle */}
                            <button
                                className="md:hidden p-2 rounded-lg hover:bg-white/10"
                                onClick={() => setShowSearch(!showSearch)}
                            >
                                <Search size={24} className="text-white" />
                            </button>

                            {/* User */}
                            <div className="flex items-center gap-3">
                                <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                                    <UserCircle size={28} className="text-white/70" />
                                </button>
                            </div>
                        </div>

                        {/* Mobile search */}
                        {showSearch && (
                            <div className="md:hidden pb-4">
                                <input
                                    type="text"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 text-white placeholder:text-white/50"
                                    placeholder="Rechercher un quiz..."
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    autoFocus
                                />
                                {filtered.length > 0 && (
                                    <div className="mt-2 w-full bg-slate-800 rounded-xl shadow-xl border border-white/10 overflow-hidden z-50 max-h-80 overflow-y-auto">
                                        {filtered.map((item) => (
                                            <Link
                                                key={item.id}
                                                href={`/quiz/${item.id}`}
                                                className="p-4 border-b border-white/10 hover:bg-white/5 cursor-pointer block"
                                                onClick={() => {
                                                    setSearch('');
                                                    setFiltered([]);
                                                    setShowSearch(false);
                                                }}
                                            >
                                                <h3 className="font-semibold text-white">{item.title}</h3>
                                                <p className="text-sm text-white/50">{item.description || 'Quiz interactif'}</p>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </nav>

                {/* Page content */}
                <main className="p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}

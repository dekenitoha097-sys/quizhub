'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Home, PlayCircle, Trophy, Star, User, PlusCircle, Sparkles } from 'lucide-react';

interface SideBarProps {
    expanded: boolean;
    onToggle: () => void;
}

const SideBar = ({ expanded, onToggle }: SideBarProps) => {
    const pathname = usePathname();

    const menuItems = [
        { icon: <Home size={22} />, label: "Accueil", href: "/quiz" },
        { icon: <PlayCircle size={22} />, label: "Explorer", href: "/quiz/explore-quizzes" },
        { icon: <Trophy size={22} />, label: "Classements", href: "/#" },
        { icon: <Star size={22} />, label: "Favoris", href: "/#" },
        { icon: <User size={22} />, label: "Mon Profil", href: "/#" },
    ];

    return (
        <>
            {/* Mobile overlay - only show when expanded */}
            {expanded && (
                <div 
                    className="md:hidden fixed inset-0 z-40 bg-slate-900/50"
                    onClick={onToggle}
                />
            )}
            
            {/* Mobile Sidebar - show when expanded */}
            {expanded && (
                <div className="md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-slate-800 to-slate-900 shadow-xl pt-20">
                    <nav className="mt-4 flex flex-col gap-2 px-3">
                        {menuItems.map((item, index) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                        ${isActive 
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
                                            : 'text-slate-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    <span className={isActive ? 'text-white' : ''}>{item.icon}</span>
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
                        <Link
                            href="/dashboard/quiz/create"
                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-medium shadow-lg"
                        >
                            <PlusCircle size={22} />
                            <span>Créer un Quiz</span>
                        </Link>
                    </div>
                </div>
            )}
            
            {/* Desktop Sidebar */}
            <div
                className={`hidden md:flex flex-col h-full transition-all duration-300
                ${expanded ? 'w-64' : 'w-20'}
                bg-gradient-to-b from-slate-800 to-slate-900 shadow-xl`}
            >
                {/* Toggle button */}
                <button
                    className="absolute -right-3 top-4 bg-indigo-600 hover:bg-indigo-500 p-1.5 rounded-full shadow-lg transition-all z-10"
                    onClick={onToggle}
                >
                    <Menu size={16} className="text-white" />
                </button>

                {/* Menu */}
                <nav className="mt-6 flex flex-col gap-2 px-3">
                    {menuItems.map((item, index) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={index}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                    ${isActive 
                                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
                                        : 'text-slate-400 hover:bg-white/10 hover:text-white'
                                    }
                                    ${!expanded ? 'justify-center' : ''}`}
                            >
                                <span className={isActive ? 'text-white' : ''}>{item.icon}</span>
                                {expanded && <span className="font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Create Quiz Button */}
                <div className="mt-auto p-4 border-t border-white/10">
                    <Link
                        href="/dashboard/quiz/create"
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-medium shadow-lg transition-all duration-200 hover:scale-105
                            ${!expanded ? 'justify-center' : ''}`}
                    >
                        <PlusCircle size={22} />
                        {expanded && <span>Créer un Quiz</span>}
                    </Link>
                </div>
            </div>
        </>
    );
};

export default SideBar;

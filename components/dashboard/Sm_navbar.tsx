'use client'

import Link from "next/link";
import { FilePlus, List, Users, BarChart3, Menu, Sparkles, X } from "lucide-react";
import { usePathname } from "next/navigation";

const Sm_AdminNavbar = () => {
    const pathname = usePathname();
    
    const nav = [
        { icon: <FilePlus size={22} />, name: "Créer un Quiz", href: "/dashboard/quiz/create" },
        { icon: <List size={22} />, name: "Mes Quiz", href: "/dashboard/quiz/my_quiz" },
        { icon: <Users size={22} />, name: "Utilisateurs", href: "/dashboard/users" },
        { icon: <BarChart3 size={22} />, name: "Statistiques", href: "/dashboard/stats" },
    ];

    return (
        <div className="drawer md:hidden">
            <input id="admin-drawer" type="checkbox" className="drawer-toggle" />

            {/* Bouton pour ouvrir le drawer */}
            <div className="drawer-content p-0">
                <label htmlFor="admin-drawer" className="btn btn-ghost btn-circle">
                    <Menu className="w-6 h-6" />
                </label>
            </div>

            {/* Drawer (sidebar) */}
            <div className="drawer-side z-50">
                <label htmlFor="admin-drawer" aria-label="close sidebar" className="drawer-overlay bg-slate-900/50"></label>
                <div className="bg-gradient-to-b from-slate-900 to-slate-800 min-h-full w-80 p-4 pt-16">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-4 mb-6 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-bold text-white">QuizHub</span>
                        </div>
                        <label htmlFor="admin-drawer" className="btn btn-ghost btn-sm btn-circle">
                            <X className="w-5 h-5 text-white/70" />
                        </label>
                    </div>
                    
                    {/* Menu */}
                    <nav className="space-y-2">
                        {nav.map((item, index) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link 
                                    key={index} 
                                    href={item.href} 
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                                        isActive 
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                                            : 'text-slate-400 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    {item.icon}
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Back to site */}
                    <div className="mt-8 pt-6 border-t border-white/10">
                        <Link 
                            href="/quiz"
                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                        >
                            <Sparkles size={22} />
                            <span className="font-medium">Retour au site</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sm_AdminNavbar;

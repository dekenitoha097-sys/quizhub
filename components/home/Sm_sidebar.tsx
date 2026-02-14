'use client'

import Link from "next/link";
import { Home, PlayCircle, User, Menu, Sparkles, PlusCircle } from 'lucide-react';
import { Trophy, Star } from "lucide-react";
import { usePathname } from "next/navigation";


const Sm_Navbar = () => {
  const pathname = usePathname();
  
  const menuItems = [
    { icon: <Home size={22} />, label: "Accueil", href: "/quiz" },
    { icon: <PlayCircle size={22} />, label: "Explorer", href: "/quiz/explore-quizzes" },
    { icon: <Trophy size={22} />, label: "Classements", href: "#" },
    { icon: <Star size={22} />, label: "Favoris", href: "#" },
    { icon: <User size={22} />, label: "Mon Profil", href: "#" },
  ];

  return (
    <div className="drawer md:hidden m-0">
      <input id="my-drawer" type="checkbox" className="drawer-toggle" />

      {/* Contenu principal */}
      <div className="drawer-content p-0 m-0">
        <label htmlFor="my-drawer" className="btn btn-ghost btn-circle">
          <Menu className="w-6 h-6" />
        </label>
      </div>

      {/* Sidebar (Drawer) */}
      <div className="drawer-side z-50">
        <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay bg-slate-900/50"></label>
        <div className="bg-gradient-to-b from-slate-900 to-slate-800 min-h-full w-80 p-4 pt-20">
          {/* Logo */}
          <div className="flex items-center gap-3 px-4 py-4 mb-6 border-b border-white/10">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">QuizHub</span>
          </div>
          
          {/* Menu */}
          <nav className="space-y-2">
            {menuItems.map((item, index) => {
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
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Create Quiz Button */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <Link 
              href="/dashboard/quiz/create"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-medium"
            >
              <PlusCircle size={22} />
              <span>Créer un Quiz</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sm_Navbar;

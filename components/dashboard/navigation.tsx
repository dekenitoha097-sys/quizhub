'use client'

import { FilePlus, List, Users, BarChart3, Sparkles } from "lucide-react";
import Link from 'next/link'
import { usePathname } from 'next/navigation';

type Props = {
  isOpen: boolean
}

const Navigation = ({ isOpen }: Props) => {
  const pathname = usePathname();
  
  const nav = [
    { icon: <FilePlus size={22} />, name: "Créer un Quiz", href: "/dashboard/quiz/create" },
    { icon: <List size={22} />, name: "Mes Quiz", href: "/dashboard/quiz/my_quiz" },
    { icon: <Users size={22} />, name: "Utilisateurs", href: "/dashboard/users" },
    { icon: <BarChart3 size={22} />, name: "Statistiques", href: "/dashboard/stats" },
  ];

  return (
    <div
      className={`hidden md:flex flex-col h-full fixed left-0 top-16 z-30 transition-all duration-300
        overflow-hidden
        ${isOpen ? 'w-64' : 'w-20'}
        bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 border-r border-slate-200 dark:border-slate-700 shadow-sm`}
    >
      {/* Header when expanded */}
      {isOpen && (
        <div className="px-4 py-4 border-b border-slate-100 dark:border-slate-700">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Menu
          </span>
        </div>
      )}

      <nav className="flex-1 p-3 space-y-2">
        {nav.map((n, k) => {
          const isActive = pathname === n.href;
          return (
            <Link
              key={k}
              href={n.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 
                ${isActive 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }
                ${!isOpen ? 'justify-center' : ''}`}
            >
              <span className={isActive ? 'text-white' : ''}>{n.icon}</span>
              {isOpen && <span className="font-medium">{n.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-700">
        <Link
            href="/quiz"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors
                ${!isOpen ? 'justify-center' : ''}`}
        >
            <Sparkles size={22} />
            {isOpen && <span className="font-medium">Retour au site</span>}
        </Link>
      </div>
    </div>
  )
}

export default Navigation

import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { User, LogOut, Settings, User as UserIcon } from "lucide-react";
import Link from "next/link";

interface UserData {
  id: string;
  name?: string;
  email?: string;
  image?: string;
}

const Account = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        setLoading(true);
        const session = await authClient.getSession();
        if (session.data?.user) {
          setUser({
            id: session.data.user.id,
            name: session.data.user.name,
            email: session.data.user.email,
            image: session.data.user.image as string,
          });
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Erreur récupération utilisateur :", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  if (loading) {
    return (
        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
    );
  }

  if (!user) {
    return (
      <Link href={"/sign/sign-in"} className="no-underline">
        <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 flex items-center gap-2 shadow-lg">
          <UserIcon size={18} />
          Se connecter
        </button>
      </Link>
    );
  }

  return (
    <div className="relative inline-block">
      <div className="dropdown dropdown-end">
        {/* Avatar button */}
        <div
          tabIndex={0}
          role="button"
          className="flex items-center cursor-pointer rounded-full hover:ring-2 hover:ring-indigo-500 transition-all p-0.5"
        >
          {user.image ? (
            <img
              src={user.image}
              alt="Avatar"
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
          )}
        </div>

        {/* Dropdown menu */}
        <ul
          tabIndex={0}
          className="dropdown-content z-[1] shadow-xl bg-white dark:bg-slate-800 rounded-2xl w-72 overflow-hidden border border-slate-200 dark:border-slate-700"
        >
          {/* Profile section */}
          <li className="p-4 flex items-center gap-3 border-b border-slate-100 dark:border-slate-700">
            {user.image ? (
                <img
                src={user.image}
                alt="Avatar"
                className="w-12 h-12 rounded-full object-cover"
                />
            ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
                    <User size={24} className="text-white" />
                </div>
            )}
            <div>
              <p className="font-semibold text-slate-800 dark:text-white">{user.name || 'Utilisateur'}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
              <Link
                href="/profile"
                className="text-indigo-600 text-xs font-medium hover:underline"
              >
                Gérer votre compte
              </Link>
            </div>
          </li>

          {/* Links */}
          <li>
            <Link
              href="/profile"
              className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-3 transition-colors"
            >
              <User size={18} />
              Mon profil
            </Link>
          </li>
          <li>
            <Link
              href="/settings"
              className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-3 transition-colors"
            >
              <Settings size={18} />
              Paramètres
            </Link>
          </li>
          <li className="border-t border-slate-100 dark:border-slate-700">
            <button className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-3 transition-colors">
              <LogOut size={18} />
              Se déconnecter
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Account;

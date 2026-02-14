import { SetStateAction } from "react";
import UserProfile from "../user/UserPropfile";
import Sm_AdminNavbar from "./Sm_navbar";
import ThemeSwap from "../home/theme-swap";
import { Sparkles } from "lucide-react";
import Link from "next/link";

type Props = {
    isOpen: boolean
    setIsopen: React.Dispatch<SetStateAction<boolean>>
}

const Navbar = ({ isOpen, setIsopen }: Props) => {
    return (
        <div className="navbar bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 fixed top-0 left-0 right-0 z-50">
            <div className="flex-none">
                <button className="hidden md:block btn btn-square btn-ghost"
                    onClick={() => setIsopen(!isOpen)}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
                </button>
                <Sm_AdminNavbar />
            </div>
            <div className="flex-1">
                <Link href="/quiz" className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        QuizHub
                    </span>
                </Link>
            </div>
            <div className="flex-none gap-2">
                <ThemeSwap />
                <UserProfile />
            </div>
        </div>
    );
}

export default Navbar;

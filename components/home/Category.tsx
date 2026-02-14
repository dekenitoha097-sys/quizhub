"use client";
import { SetStateAction, useEffect, useState } from "react";
import { Quiz } from "@/lib/type";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
    setQuizs: React.Dispatch<SetStateAction<Quiz[]>>
}

export default function CategoriesBar({ setQuizs }: Props) {
    const categories = [
        "Tout",
        "Culture générale",
        "Histoire",
        "Géographie",
        "Sciences",
        "Mathématiques",
        "Littérature",
        "Musique",
        "Cinéma",
        "Sport",
        "Technologie",
        "Art",
        "Actualités",
        "autre"
    ];

    const [active, setActive] = useState("Tout");
    const [searchQuery, setSearchQuery] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const router = useRouter();

    // Recherche avec debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchQuery(searchInput);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput]);

    useEffect(() => {
        async function get_quizs() {
            try {
                let url = "/api/quizs";
                const params = new URLSearchParams();
                
                if (searchQuery && searchQuery.trim() !== "") {
                    params.set("search", searchQuery);
                }
                
                if (params.toString()) {
                    url += "?" + params.toString();
                }
                
                const res = await fetch(url);
                const json = await res.json();

                // Si l'API renvoie { data: [...] }, récupérer json.data
                const quizData: Quiz[] = Array.isArray(json) ? json : json.data;

                // Parser le champ data si c'est une string
                const parsedQuizs: Quiz[] = quizData.map((quiz) => ({
                    ...quiz,
                    data: typeof quiz.data === "string" ? JSON.parse(quiz.data) : quiz.data,
                }));

                setQuizs(parsedQuizs);
                
                // Si un seul résultat et recherche non vide, rediriger directement
                if (parsedQuizs.length === 1 && searchQuery.trim() !== "") {
                    router.push(`/quiz/${parsedQuizs[0].id}`);
                }
            } catch (error) {
                console.error("Erreur fetch quizs:", error);
            }
        }

        get_quizs();
    }, [searchQuery, setQuizs, router]);


    return (
        <div className="space-y-3">
            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                    type="text"
                    placeholder="Rechercher un quiz..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                {searchInput && (
                    <button
                        onClick={() => setSearchInput("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => {
                            setActive(cat);
                            setSearchInput("");
                            setSearchQuery("");
                        }}
                        className={`btn btn-sm rounded-full transition-all duration-200 whitespace-nowrap ${
                            active === cat 
                                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 shadow-md hover:shadow-lg" 
                                : "btn-outline border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
}

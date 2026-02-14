'use client';
import { useState } from "react";
import QuizList from "@/components/home/GetQuizs";
import { Quiz } from "@/lib/type";
import QuizFilter from "@/components/home/Category";
import { Sparkles } from "lucide-react";

export default function Home() {
const [quizs, setQuizs] = useState<Quiz[]>([])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Header section with gradient background */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 pt-4 pb-6 px-4 -mt-2">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-white/80" />
                    <span className="text-white/80 text-sm font-medium">Découvrez des quizzes passionnants</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Explorez nos Quiz
                </h1>
                <p className="text-white/70 max-w-xl">
                    Testez vos connaissances avec notre collection de quiz dans différentes catégories. 
                    Défiez-vous et partagez vos résultats !
                </p>
            </div>
        </div>

        {/* Categories */}
        <div className="max-w-7xl mx-auto px-4 -mt-2">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-2">
                <QuizFilter setQuizs={setQuizs}/>
            </div>
        </div>
      
        {/* Quiz Grid */}
        <div className="max-w-7xl mx-auto px-4 pt-2">
            <div className="flex md:flex-col-reverse m-auto gap-4 lg:flex-row w-full">
                <QuizList quizs={quizs} setQuizs={setQuizs}/>
            </div>
        </div>
    </div>
  );
}

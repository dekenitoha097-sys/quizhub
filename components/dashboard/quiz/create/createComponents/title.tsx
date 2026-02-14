'use client'

import { QuizInput } from "@/lib/type";
import { SetStateAction } from "react";
import { HelpCircle } from "lucide-react";

type Props = {
    quizInputs: QuizInput;
    QuizInputs: QuizInput[];
    groupkey: number;
    setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>;
};

const QuizTitle = ({ quizInputs, QuizInputs, groupkey, setQuizinputs }: Props) => {
    const handleSetTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
        const copies = [...QuizInputs];
        copies[groupkey].title = e.target.value;
        setQuizinputs(copies);
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Écrivez votre question</span>
            </div>
            <input
                required
                value={quizInputs.title}
                onChange={handleSetTitle}
                type="text"
                placeholder="Quelle est la capitale de la France ?"
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 dark:bg-slate-700 dark:text-white transition-all"
            />
        </div>
    );
};

export default QuizTitle;

'use client'

import { Multiple, QuizInput } from "@/lib/type";
import { SetStateAction } from "react";
import AddAndRemoveBtn from "./AddAndRemoveBtn";
import { ListOrdered } from "lucide-react";

type Props = {
  quizInputs: QuizInput;
  QuizInputs: QuizInput[];
  setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>;
  groupkey: number;
};

const Proposition = ({ QuizInputs, quizInputs, groupkey, setQuizinputs }: Props) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <ListOrdered className="w-4 h-4 text-emerald-600" />
        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Saisissez les propositions
        </p>
      </div>

      {quizInputs.type === "unique"
        ? quizInputs.choice.map((input, idx) => (
            <div key={idx} className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 dark:bg-slate-600 rounded-full flex items-center justify-center text-xs font-medium text-slate-500">
                {String.fromCharCode(65 + idx)}
              </span>
              <input
                key={idx}
                type="text"
                required
                value={input}
                placeholder={`Proposition ${idx + 1}`}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-slate-50 dark:bg-slate-700 dark:text-white transition-all"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const copies = [...QuizInputs];
                  copies[groupkey].choice[idx] = e.target.value;
                  setQuizinputs(copies);
                }}
              />
            </div>
          ))
        : quizInputs.choice.map((input, idx) => (
            <div key={idx} className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 dark:bg-slate-600 rounded-full flex items-center justify-center text-xs font-medium text-slate-500">
                {String.fromCharCode(65 + idx)}
              </span>
              <input
                key={idx}
                type="text"
                required
                value={input.proposition}
                placeholder={`Proposition ${idx + 1}`}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-slate-50 dark:bg-slate-700 dark:text-white transition-all"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const copies = [...QuizInputs];
                  (copies[groupkey].choice as Multiple[])[idx].proposition = e.target.value;
                  setQuizinputs(copies);
                }}
              />
            </div>
          ))}

      <AddAndRemoveBtn
        setQuizinputs={setQuizinputs}
        quizInputs={quizInputs}
        groupkey={groupkey}
        QuizInputs={QuizInputs}
      />
    </div>
  );
};

export default Proposition;

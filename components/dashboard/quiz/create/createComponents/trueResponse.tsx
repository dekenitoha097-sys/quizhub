import { Multiple, QuizInput } from "@/lib/type";
import { SetStateAction } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

type Props = {
    QuizInputs: QuizInput[],
    quizInputs: QuizInput,
    setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>
    groupkey: number
}

const TrueResponse = ({ quizInputs, QuizInputs, setQuizinputs, groupkey }: Props) => {
    const hasValidPropositions = quizInputs.choice.length > 0 && 
        (quizInputs.type === "unique" 
            ? quizInputs.choice.some(c => typeof c === "string" && c.trim() !== "")
            : quizInputs.choice.some(c => typeof c === "object" && "proposition" in c && c.proposition.trim() !== ""));

    return (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-600">
            {
                quizInputs.type === "unique" ?
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Sélectionnez la bonne réponse</p>
                        </div>
                        <select 
                            defaultValue="" 
                            className="select select-bordered w-full border-indigo-200 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-900/20 text-sm rounded-xl"
                            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                const copies = [...QuizInputs];
                                (copies[groupkey] as { trueResponse: string }).trueResponse = e.target.value;
                                setQuizinputs(copies)
                            }}
                        >
                            <option value="" disabled>
                                {hasValidPropositions ? "Choisir..." : "Ajoutez d'abord des propositions"}
                            </option>
                            {quizInputs.choice
                                .filter(c => typeof c === "string" && c.trim() !== "")
                                .map((opt, k) => (
                                    <option key={k} value={`${opt}`}>
                                        {opt}
                                    </option>
                                ))
                            }
                        </select>
                    </div>
                    :
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Cochez les bonnes réponses</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {quizInputs.choice
                                .filter(c => typeof c === "object" && "proposition" in c && c.proposition.trim() !== "")
                                .map((check, k) => {
                                    const originalIndex = quizInputs.choice.findIndex(
                                        c => typeof c === "object" && "proposition" in c && c.proposition === check.proposition
                                    );
                                    return (
                                        <div 
                                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                                                check.isChecked 
                                                    ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700' 
                                                    : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:border-emerald-300'
                                            }`}
                                            key={k}
                                            onClick={() => {
                                                const copies = [...QuizInputs];
                                                (copies[groupkey].choice[originalIndex] as Multiple).isChecked = !check.isChecked;
                                                setQuizinputs(copies);
                                            }}
                                        >
                                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                                                check.isChecked 
                                                    ? 'bg-emerald-500 border-emerald-500' 
                                                    : 'border-slate-300 dark:border-slate-500'
                                            }`}>
                                                {check.isChecked && <CheckCircle2 className="w-3 h-3 text-white" />}
                                            </div>
                                            <span className="text-sm text-slate-700 dark:text-slate-200 truncate">
                                                {check.proposition}
                                            </span>
                                        </div>
                                    );
                                })
                            }
                        </div>
                        {!hasValidPropositions && (
                            <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
                                <XCircle className="w-3 h-3" />
                                Ajoutez d&apos;abord des propositions
                            </p>
                        )}
                    </div>
            }
        </div>
    );
}

export default TrueResponse;

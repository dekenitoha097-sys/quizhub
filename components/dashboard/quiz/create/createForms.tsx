import { Multiple, QuizInput } from "@/lib/type";
import QuizTitle from "./createComponents/title";
import Proposition from "./createComponents/propositions";
import TrueResponse from "./createComponents/trueResponse";
import { SetStateAction } from "react";
import { Trash2 } from "lucide-react";

type Props = {
    QuizInputs: QuizInput[],
    setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>
}
const CreateForm = ({ QuizInputs, setQuizinputs }: Props) => {

    const removeQuestion = (index: number) => {
        if (QuizInputs.length > 1) {
            const newInputs = [...QuizInputs];
            newInputs.splice(index, 1);
            setQuizinputs(newInputs);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {
                QuizInputs.map((quizInputs, groupkey) => (
                    <div key={groupkey} className="relative group">
                        {/* Question number badge */}
                        <div className="absolute -top-3 left-4 z-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            Question {groupkey + 1}
                        </div>
                        
                        {/* Delete button */}
                        {QuizInputs.length > 1 && (
                            <button
                                onClick={() => removeQuestion(groupkey)}
                                className="absolute -top-3 right-4 z-10 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                        
                        <div className="space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                            <QuizTitle quizInputs={quizInputs} QuizInputs={QuizInputs} groupkey={groupkey} setQuizinputs={setQuizinputs} />
                            <Proposition quizInputs={quizInputs} groupkey={groupkey} setQuizinputs={setQuizinputs} QuizInputs={QuizInputs} />
                            <TrueResponse quizInputs={quizInputs} setQuizinputs={setQuizinputs} QuizInputs={QuizInputs} groupkey={groupkey} />
                        </div>
                    </div>
                ))
            }
        </div>
    );
}

export default CreateForm;

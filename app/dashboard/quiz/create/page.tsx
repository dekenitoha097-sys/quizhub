'use client'
import Title from "@/components/dashboard/title";
import { QuizInput } from "@/lib/type";
import { useEffect, useState } from "react";
import CreateForm from "@/components/dashboard/quiz/create/createForms";
import SingleCeateButton from "@/components/dashboard/quiz/create/SingleCeateButton";
import MultipleCreateButton from "@/components/dashboard/quiz/create/MultipleCreateButton";
import SendSaveBtn from "@/components/dashboard/quiz/create/createComponents/Verify";
import { Sparkles, Plus } from "lucide-react";

const Create = () => {
    const [quizInputs, setQuizinputs] = useState<QuizInput[]>([{ title: '', choice: ['', ''], trueResponse: '', type: 'unique' }])
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>('')
    const [visibility, setVisibility] = useState<string>("public");
    const [dificult, setDificult] = useState<string>("Moyen");
    const [category, setCategory] = useState<string>("")

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <Title>Créez un quiz</Title>
                </div>
                <p className="text-slate-600 dark:text-slate-400 ml-14">
                    Ajoutez vos questions et créez un quiz interactif
                </p>
            </div>

            {/* Action buttons */}
            <div className="max-w-7xl mx-auto mb-6">
                <div className="flex flex-wrap gap-3">
                    <SingleCeateButton quizInputs={quizInputs} setQuizinputs={setQuizinputs} />
                    <MultipleCreateButton quizInputs={quizInputs} setQuizinputs={setQuizinputs} />
                </div>
            </div>

            {/* Questions grid */}
            <div className="max-w-7xl mx-auto">
                <CreateForm QuizInputs={quizInputs} setQuizinputs={setQuizinputs} />
            </div>

            {/* Save buttons */}
            <div className="max-w-7xl mx-auto mt-6">
                <SendSaveBtn
                    QuizInputs={quizInputs}
                    title={title} setTitle={setTitle}
                    description={description} setDescription={setDescription}
                    visibility={visibility} setVisibility={setVisibility}
                    setCategory={setCategory} setDificult={setDificult}
                    dificult={dificult} category={category}
                />
            </div>
        </div>
    );
}

export default Create;

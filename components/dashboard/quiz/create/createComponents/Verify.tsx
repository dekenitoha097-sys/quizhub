import { Multiple, QuizInput } from "@/lib/type";
import { useState } from "react";
import { useRef } from "react";
import { SetStateAction } from "react";
import { SendComponent } from "./SendComponent";
import { CheckCircle, AlertCircle, Save, Send } from "lucide-react";

type Props = {
    QuizInputs: QuizInput[],
    setTitle: React.Dispatch<SetStateAction<string>>,
    title: string,
    description: string,
    setDescription: React.Dispatch<SetStateAction<string>>
    setVisibility: React.Dispatch<SetStateAction<string>>,
    visibility: string,
    setCategory: React.Dispatch<SetStateAction<string>>;
    setDificult: React.Dispatch<SetStateAction<string>>;
    category: string;
    dificult: string
}

const SendSaveBtn = ({ QuizInputs, title, setTitle, description, setDescription, setVisibility, visibility, category, dificult, setCategory, setDificult }: Props) => {
    const ref = useRef<HTMLDialogElement>(null)
    const [type, setType] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [valid, setValid] = useState<boolean>(false)

    const handleSend = () => {
        if (QuizInputs.length === 0) {
            setType("Aucune question ajoutée");
            setMessage("Veuillez ajouter au moins une question avant de continuer.");
            ref.current?.showModal();
            return;
        }
        for (let i = 0; i < QuizInputs.length; i++) {
            const quiz = QuizInputs[i];

            if (quiz.title.trim() === "") {
                setType("Question vide");
                setMessage(`La question ${i + 1} est vide. Veuillez entrer l'intitulé.`);
                ref.current?.showModal();
                return;
            }

            for (let j = 0; j < quiz.choice.length; j++) {
                const choice = quiz.choice[j];

                if (quiz.type === "unique" && typeof choice === "string") {
                    if (choice.trim() === "") {
                        setType("Proposition vide");
                        setMessage(`La proposition ${j + 1} de la question "${quiz.title}" est vide.`);
                        ref.current?.showModal();
                        return;
                    }
                }

                if (quiz.type === "multiple" && typeof choice === "object") {
                    if (choice.proposition.trim() === "") {
                        setType("Proposition vide");
                        setMessage(`La proposition ${j + 1} de la question "${quiz.title}" est vide.`);
                        ref.current?.showModal();
                        return;
                    }
                }
            }

            if (quiz.type === "unique") {
                if (quiz.trueResponse.trim() === "") {
                    setType("Bonne réponse manquante");
                    setMessage(`Veuillez indiquer la bonne réponse pour la question ${i + 1}.`);
                    ref.current?.showModal();
                    return;
                }
            }
            
            // Check for multiple choice
            if (quiz.type === "multiple") {
                const hasCorrectAnswer = (quiz.choice as Multiple[]).some(c => c.isChecked);
                if (!hasCorrectAnswer) {
                    setType("Bonne réponse manquante");
                    setMessage(`Veuillez sélectionner au moins une bonne réponse pour la question ${i + 1}.`);
                    ref.current?.showModal();
                    return;
                }
            }
        }
        setValid(true)
    };


    return (
        <div className="flex justify-end gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <button 
                className="btn btn-outline border-slate-300 dark:border-slate-600 gap-2"
            >
                <Save className="w-4 h-4" />
                Brouillon
            </button>

            <button 
                className="btn btn-primary bg-gradient-to-r from-indigo-600 to-purple-600 border-0 gap-2"
                onClick={handleSend}
            >
                <Send className="w-4 h-4" />
                Créer le quiz
            </button>

            <dialog ref={ref} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box bg-white dark:bg-slate-800">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                        {type}
                    </h3>
                    <p className="py-4 text-slate-600 dark:text-slate-300">
                        {message}
                    </p>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn btn-primary" onClick={() => setMessage('')}>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Corriger
                            </button>
                        </form>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>Fermer</button>
                </form>
            </dialog>

            <SendComponent 
                QuizInputs={QuizInputs} 
                title={title} 
                setTitle={setTitle} 
                description={description} 
                setDescription={setDescription} 
                valid={valid} 
                setValid={setValid}
                setVisibility={setVisibility} 
                visibility={visibility}
                setCategory={setCategory}
                setDificult={setDificult}
                dificult={dificult} 
                category={category} 
            />
        </div>
    );
}

export default SendSaveBtn;

'use client'

import { QuizInput } from "@/lib/type";
import { Multiple } from "@/lib/type";
import { SetStateAction, useRef, useState } from "react";
import { Plus, Minus, Trash2, AlertTriangle } from 'lucide-react';

type Props = {
    quizInputs: QuizInput;
    QuizInputs: QuizInput[];
    setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>;
    groupkey: number;
};

const AddAndRemoveBtn = ({ quizInputs, setQuizinputs, QuizInputs, groupkey }: Props) => {
    const modalRef = useRef<HTMLDialogElement>(null);
    const [message, setMessage] = useState<string>("");

    const showTempMessage = (msg: string) => {
        setMessage(msg);
        setTimeout(() => setMessage(""), 3000);
    };

    const addChoice = () => {
        if (QuizInputs[groupkey].choice.length >= 6) {
            showTempMessage("Maximum 6 propositions atteint");
            return;
        }
        const copies = [...QuizInputs];
        if (quizInputs.type === "unique") {
            (copies[groupkey].choice as string[]).push("");
        } else {
            (copies[groupkey].choice as Multiple[]).push({ proposition: '', isChecked: false });
        }
        setQuizinputs(copies);
    };

    const removeChoice = () => {
        if (QuizInputs[groupkey].choice.length <= 2) {
            showTempMessage("Minimum 2 propositions requis");
            return;
        }
        const copies = [...QuizInputs];
        if (quizInputs.type === "unique") {
            (copies[groupkey].choice as string[]).pop();
        } else {
            (copies[groupkey].choice as Multiple[]).pop();
        }
        setQuizinputs(copies);
    };

    const deleteGroup = () => {
        const copies = [...QuizInputs];
        copies.splice(groupkey, 1);
        setQuizinputs(copies);
        modalRef.current?.close();
    };

    return (
        <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-600">
            <div className="flex flex-wrap items-center gap-2">
                <button
                    onClick={addChoice}
                    className="flex items-center justify-center w-9 h-9 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition"
                    title="Ajouter une proposition"
                >
                    <Plus size={18} />
                </button>

                <button
                    onClick={removeChoice}
                    className="flex items-center justify-center w-9 h-9 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition"
                    title="Supprimer une proposition"
                >
                    <Minus size={18} />
                </button>

                <span className="text-xs text-slate-400 ml-2">
                    {QuizInputs[groupkey].choice.length}/6 propositions
                </span>
            </div>

            {/* Message temporaire */}
            {message && (
                <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-lg">
                    <AlertTriangle className="w-4 h-4" />
                    {message}
                </div>
            )}

            {/* Modal de confirmation */}
            <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box bg-white dark:bg-slate-800">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        Confirmer la suppression
                    </h3>
                    <p className="py-4 text-slate-600 dark:text-slate-300">
                        Êtes-vous sûr de vouloir supprimer cette question ? Cette action est irréversible.
                    </p>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn btn-ghost">
                                Annuler
                            </button>
                        </form>
                        <button
                            onClick={deleteGroup}
                            className="btn btn-error text-white"
                        >
                            <Trash2 className="w-4 h-4" />
                            Supprimer
                        </button>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>Fermer</button>
                </form>
            </dialog>
        </div>
    );
};

export default AddAndRemoveBtn;

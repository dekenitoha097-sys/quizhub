
import { QuizInput } from "@/lib/type";
import { useState, useRef } from "react";
import { Rocket, AlertTriangle, CheckCircle, XCircle, ExternalLink } from "lucide-react";
import Link from "next/link";

type Props = {
    QuizInputs: QuizInput[],
    title: string,
    description: string,
    visibility: string,
    valid: boolean,
    category: string;
    dificult: string
}

export const SendBtn = ({ QuizInputs, title, description, visibility, valid, category, dificult }: Props) => {
    const [isLoading, setIsloading] = useState<boolean>(false)
    const [error, setError] = useState<string>("")
    const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false)
    const [quizId, setQuizId] = useState<string>("")
    const successDialogRef = useRef<HTMLDialogElement>(null)

    const handleSendQuizs = async () => {
        setIsloading(true)
        setError("")
        
        try {
            if (title.trim() === "") {
                setError("Le titre est obligatoire");
                return;
            }

            if (visibility.trim() === "") {
                setError("La visibilité est obligatoire");
                return;
            }

            if (category.trim() === "") {
                setError("La catégorie est obligatoire");
                return;
            }

            const res = await fetch("/api/quizs", {
                method: "POST",
                headers: { 'Content-Type': "application/json" },
                body: JSON.stringify({
                    title,
                    description,
                    data: QuizInputs,
                    visibility,
                    category,
                    dificult,
                }),
            });

            const data = await res.json();
            
            if (res.ok) {
                setQuizId(data.id);
                setShowSuccessModal(true);
                setTimeout(() => {
                    successDialogRef.current?.showModal();
                }, 100);
            } else {
                setError(data.error || "Une erreur est survenue");
            }

        } catch (error) {
            console.error("Erreur lors de la création du quiz :", error);
            setError("Une erreur est survenue.");
        } finally {
            setIsloading(false);
        }
    }

    return (
        <div className="w-full">
            {error && (
                <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    {error}
                </div>
            )}
            <button
                onClick={handleSendQuizs}
                disabled={isLoading}
                className="w-full btn bg-gradient-to-r from-indigo-600 to-purple-600 border-0 text-white hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 gap-2"
            >
                {isLoading ? (
                    <span className="loading loading-spinner loading-sm"></span>
                ) : (
                    <>
                        <Rocket className="w-4 h-4" />
                        Publier le quiz
                    </>
                )}
            </button>

            {/* Modale de succès */}
            <dialog ref={successDialogRef} className="modal">
                <div className="modal-box max-w-md bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 border border-white/20 text-white text-center">
                    <div className="flex flex-col items-center py-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center mb-4 shadow-lg animate-pulse">
                            <CheckCircle className="w-10 h-10 text-white" />
                        </div>
                        
                        <h3 className="text-2xl font-bold mb-2">Quiz créé avec succès !</h3>
                        <p className="text-white/70 mb-6">
                            Votre quiz &quot;{title}&quot; a été publié et est maintenant visible par les autres utilisateurs.
                        </p>

                        <div className="flex flex-col gap-3 w-full">
                            <Link
                                href={`/quiz/${quizId}`}
                                className="btn bg-white/10 hover:bg-white/20 border-white/20 text-white gap-2"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Voir le quiz
                            </Link>
                            <Link
                                href="/dashboard/quiz/my_quiz"
                                className="btn bg-gradient-to-r from-indigo-600 to-purple-600 border-0 text-white gap-2"
                            >
                                Voir mes quiz
                            </Link>
                        </div>
                    </div>
                    <form method="dialog" className="modal-backdrop">
                        <button onClick={() => setShowSuccessModal(false)}>Fermer</button>
                    </form>
                </div>
            </dialog>
        </div>
    );
}

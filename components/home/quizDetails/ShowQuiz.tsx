
import { Quiz, Multiple } from "@/lib/type";
import { useEffect, useState } from "react";
import ResultDialog from "./ResultDialog";
import { CheckCircle, XCircle, ArrowRight, Check } from "lucide-react";

// Skeleton stylisé
const QuizSkeleton = () => {
    return (
        <div className="space-y-6 bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-2xl max-w-3xl mx-auto animate-pulse w-full">
            <div className="h-8 bg-white/20 rounded w-3/4 mx-auto"></div>

            <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, idx) => (
                    <div key={idx} className="h-14 bg-white/10 rounded-xl w-full"></div>
                ))}
            </div>

            <div className="h-12 bg-white/20 rounded-lg w-32 mx-auto mt-6"></div>
        </div>
    );
};

type Props = {
    quiz?: Quiz;
};

const ShowQuiz = ({ quiz }: Props) => {
    const [visibleChoices, setVisibleChoices] = useState<(string | Multiple)[]>([]);
    const [commpteur, setCompteur] = useState<number>(0);
    const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
    const [showCorrection, setShowCorrection] = useState<boolean>(false);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [correctAnswers, setCorrectAnswers] = useState<string[]>([]);

    const [isFinish, setIsfinish] = useState<boolean>(false)
    const [score, setScore] = useState<number>(0);


    useEffect(() => {
        if (!quiz || !quiz.data[commpteur]) return;

        const currentQuestion = quiz.data[commpteur];
        const choices = currentQuestion.choice;

        // Réinitialisation des états
        setVisibleChoices([]);
        setSelectedAnswers([]);
        setShowCorrection(false);
        setIsCorrect(null);
        setCorrectAnswers([]);

        // Traitement des choix visibles
        if (currentQuestion.type === "unique") {
            if (Array.isArray(choices) && typeof choices[0] === "string") {
                setVisibleChoices(choices as string[]);
            }
        }

        if (currentQuestion.type === "multiple") {
            if (
                Array.isArray(choices) &&
                typeof choices[0] === "object" &&
                "proposition" in choices[0]
            ) {
                setVisibleChoices(choices as Multiple[]);
            }
        }

    }, [quiz, commpteur]);

    // Squelette de chargement
    if (!quiz) return <QuizSkeleton />;

    const currentQuestion = quiz.data[commpteur];
    const totalQuestions = quiz.data.length;
    const progress = ((commpteur + 1) / totalQuestions) * 100;

    const handleSelect = (value: string) => {
        if (showCorrection) return;
        
        if (currentQuestion.type === "unique") {
            setSelectedAnswers([value]);
        } else {
            setSelectedAnswers((prev) =>
                prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
            );
        }
    };

    const verifyAnswer = () => {
        if (!quiz) return;

        let correct: string[] = [];

        if (currentQuestion.type === "unique") {
            correct = [currentQuestion.trueResponse as string];
            setCorrectAnswers(correct);
            const isAnswerCorrect = selectedAnswers[0] === correct[0];
            setIsCorrect(isAnswerCorrect);
            if (isAnswerCorrect) setScore(prev => prev + 1);
        }

        if (currentQuestion.type === "multiple") {
            correct = (currentQuestion.choice as Multiple[])
                .filter((c) => c.isChecked)
                .map((c) => c.proposition)
                .sort();

            setCorrectAnswers(correct);

            const selected = [...selectedAnswers].sort();
            const isAnswerCorrect = JSON.stringify(correct) === JSON.stringify(selected);

            setIsCorrect(isAnswerCorrect);
            if (isAnswerCorrect) setScore(prev => prev + 1);
        }

        setShowCorrection(true);

    };

    const goToNext = () => {
        if (commpteur + 1 < quiz!.data.length) {
            setCompteur((prev) => prev + 1);
        }
    };


    return (
        <div className="space-y-4 bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl shadow-2xl max-w-3xl mx-auto w-full border border-white/10">
            {/* Progress bar */}
            <div className="flex items-center justify-between text-white/70 text-sm mb-2">
                <span>Question {commpteur + 1} sur {totalQuestions}</span>
                <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-gradient-to-r from-indigo-400 to-pink-400 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Titre de la question */}
            <h2 className="text-xl md:text-2xl font-bold text-white text-center">
                {currentQuestion.title}
            </h2>

            {/* Affichage des propositions */}
            <div className="space-y-3">
                {visibleChoices.map((choice, index) => {
                    const value = typeof choice === "string" ? choice : choice.proposition;
                    const isChecked = selectedAnswers.includes(value);
                    const isCorrectAnswer = correctAnswers.includes(value);

                    let cardClass = "bg-white/5 border border-white/10 hover:bg-white/10";
                    let iconClass = "text-white/40";
                    
                    if (showCorrection) {
                        if (isCorrectAnswer) {
                            cardClass = "bg-green-500/20 border-green-400/50";
                            iconClass = "text-green-400";
                        } else if (isChecked && !isCorrectAnswer) {
                            cardClass = "bg-red-500/20 border-red-400/50";
                            iconClass = "text-red-400";
                        }
                    } else if (isChecked) {
                        cardClass = "bg-indigo-500/20 border-indigo-400/50";
                        iconClass = "text-indigo-400";
                    }

                    return (
                        <label
                            key={index}
                            className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-200 space-x-3 ${cardClass} ${
                                !showCorrection ? 'hover:scale-[1.01]' : ''
                            }`}
                        >
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${iconClass} ${
                                isChecked ? 'border-current' : 'border-white/30'
                            }`}>
                                {isChecked && <Check className="w-4 h-4" />}
                            </div>
                            <input
                                type={currentQuestion.type === "unique" ? "radio" : "checkbox"}
                                name={`input-${commpteur + index * Math.random() * 100}`}
                                value={value}
                                checked={isChecked}
                                onChange={() => handleSelect(value)}
                                disabled={showCorrection}
                                className="sr-only"
                            />
                            <span className="text-white text-base">{value}</span>
                        </label>
                    );
                })}
            </div>

            {/* Résultat */}
            {showCorrection && (
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                    isCorrect 
                        ? "bg-green-500/20 border border-green-400/30" 
                        : "bg-red-500/20 border border-red-400/30"
                }`}>
                    {isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    ) : (
                        <XCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                    )}
                    <div className="text-white">
                        <span className="font-semibold">
                            {isCorrect ? "Bonne réponse !" : "Mauvaise réponse."}
                        </span>
                        {!isCorrect && correctAnswers.length > 0 && (
                            <span className="ml-2 text-white/70">
                                Réponse{correctAnswers.length > 1 ? 's' : ''} correcte{correctAnswers.length > 1 ? 's' : ''} : {correctAnswers.join(", ")}
                            </span>
                        )}
                    </div>
                </div>
            )}

            {/* Boutons d'action */}
            <div className="flex flex-col md:flex-row justify-end gap-3 mt-4">
                {!showCorrection ? (
                    <button
                        onClick={verifyAnswer}
                        className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                        disabled={selectedAnswers.length === 0}
                    >
                        Vérifier ma réponse
                    </button>
                ) : (
                    <button
                        onClick={goToNext}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        disabled={commpteur + 1 >= quiz.data.length}
                    >
                        {commpteur + 1 >= quiz.data.length ? 'Voir les résultats' : 'Question suivante'}
                        <ArrowRight className="w-5 h-5" />
                    </button>
                )}
                
                {/* Bouton Afficher uniquement à la dernière question */}
                {commpteur === quiz.data.length - 1 && showCorrection && (
                    <button 
                        className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                        onClick={() => setIsfinish(true)}
                    >
                        Voir le résultat final 🎯
                    </button>
                )}
            </div>
            
            <ResultDialog isFinish={isFinish} setIsfinish={setIsfinish} quiz={quiz} score={score} quiz_lenght={quiz.data.length} />
        </div>
    );
};

export default ShowQuiz;

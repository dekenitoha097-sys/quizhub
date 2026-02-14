import { SetStateAction, useEffect, useRef } from "react";
import { Multiple, Quiz } from "@/lib/type";
import { Trophy, Star, Target, X, CheckCircle, XCircle, Home, RotateCcw } from "lucide-react";
import Link from "next/link";

type Props = {
  isFinish: boolean;
  setIsfinish: React.Dispatch<SetStateAction<boolean>>;
  quiz: Quiz;
  score: number;
  quiz_lenght: number;
};

const ResultDialog = ({ isFinish, setIsfinish, quiz, score, quiz_lenght }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isFinish) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isFinish]);

  const handleClose = () => {
    setIsfinish(false);
  };

  const getCorrectAnswers = (question: Quiz["data"][0]): string[] => {
    if (question.type === "unique") {
      return [question.trueResponse as string];
    }
    if (question.type === "multiple") {
      return (question.choice as Multiple[])
        .filter((c) => c.isChecked)
        .map((c) => c.proposition);
    }
    return [];
  };

  const getAllChoices = (question: Quiz["data"][0]): string[] => {
    if (question.type === "unique") {
      return question.choice as string[];
    }
    if (question.type === "multiple") {
      return (question.choice as Multiple[]).map((c) => c.proposition);
    }
    return [];
  };

  const percentage = Math.round((score / quiz_lenght) * 100);

  // Message selon le score
  const getResultMessage = () => {
    if (percentage >= 90) return { emoji: "🏆", message: "Excellent ! Vous êtes un expert !", color: "text-amber-500" };
    if (percentage >= 70) return { emoji: "🌟", message: "Très bien ! Continuez comme ça !", color: "text-green-500" };
    if (percentage >= 50) return { emoji: "👍", message: "Pas mal ! Vous pouvez faire mieux !", color: "text-blue-500" };
    return { emoji: "💪", message: "Continuez à vous entraîner !", color: "text-orange-500" };
  };

  const result = getResultMessage();

  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 border border-white/20 text-white">
        {/* Header avec effet de dégradé */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 mb-4 shadow-lg">
            <span className="text-4xl">{result.emoji}</span>
          </div>
          <h3 className="text-2xl font-bold mb-2">Résultat du Quiz</h3>
          <p className={`text-lg font-semibold ${result.color}`}>{result.message}</p>
        </div>

        {/* SCORE & POURCENTAGE */}
        <div className="flex flex-col sm:flex-row items-center justify-around mb-8 gap-6">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-white/10"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="url(#gradient)"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={351}
                strokeDashoffset={351 - (351 * percentage) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold">{percentage}%</span>
            </div>
          </div>

          <div className="text-center bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Target className="w-6 h-6 text-pink-400" />
              <p className="text-xl font-bold">Score</p>
            </div>
            <p className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              {score} / {quiz_lenght}
            </p>
            <p className="text-sm text-white/60 mt-2">
              Vous avez répondu correctement à {score} question{score > 1 ? "s" : ""} sur {quiz_lenght}
            </p>
          </div>
        </div>

        {/* Badges de performance */}
        <div className="flex justify-center gap-4 mb-6">
          {percentage >= 70 && (
            <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/30">
              <Trophy className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm font-medium">Quiz réussi</span>
            </div>
          )}
          {percentage >= 90 && (
            <div className="flex items-center gap-2 bg-amber-500/20 px-4 py-2 rounded-full border border-amber-500/30">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">Score exceptionnel</span>
            </div>
          )}
        </div>

        {/* LISTE DES QUESTIONS ET RÉPONSES */}
        <div className="bg-white/5 rounded-2xl p-4 mb-6 backdrop-blur-sm">
          <p className="mb-4 text-sm text-white/70 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Voici les bonnes réponses pour chaque question :
          </p>

          <div className="space-y-4 max-h-60 overflow-y-auto">
            {quiz.data.map((question, index) => {
              const correctAnswers = getCorrectAnswers(question);
              const allChoices = getAllChoices(question);

              return (
                <div key={index} className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <p className="font-semibold mb-2 flex items-start gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/30 text-xs flex-shrink-0">{index + 1}</span>
                    {question.title}
                  </p>
                  <ul className="ml-8 space-y-1">
                    {allChoices.map((choice, idx) => {
                      const isCorrect = correctAnswers.includes(choice);
                      return (
                        <li
                          key={idx}
                          className={`px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
                            isCorrect
                              ? "bg-green-500/20 text-green-300 border border-green-500/30"
                              : "bg-red-500/10 text-red-300/70 border border-red-500/20"
                          }`}
                        >
                          {isCorrect ? <CheckCircle className="w-4 h-4 flex-shrink-0" /> : <XCircle className="w-4 h-4 flex-shrink-0" />}
                          {choice}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOUTONS D'ACTION */}
        <div className="modal-action flex-wrap justify-center gap-3 mt-6">
          <button 
            className="btn bg-white/10 hover:bg-white/20 border-white/20 text-white gap-2"
            onClick={handleClose}
          >
            <RotateCcw className="w-4 h-4" />
            Réessayer
          </button>
          <Link
            href="/quiz"
            className="btn bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border-0 text-white gap-2"
            onClick={handleClose}
          >
            <Home className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={handleClose}>Fermer</button>
      </form>
    </dialog>
  );
};

export default ResultDialog;

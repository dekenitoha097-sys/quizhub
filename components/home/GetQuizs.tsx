'use client';
import React, { SetStateAction, useEffect, useState } from 'react';
import QuizCard from './Quiz';
import { Quiz } from '@/lib/type';
import Skeleton from './Skeleton';
import { AlertCircle } from "lucide-react";


type Props = {
    quizs: Quiz[],
    setQuizs: React.Dispatch<SetStateAction<Quiz[]>>
}

export default function QuizList({ quizs, setQuizs }: Props) {
    const [isLoading, setIsloading] = useState<boolean>(false);

    useEffect(() => {
        async function get_quizs() {
            setIsloading(true);
            try {
                const res = await fetch("/api/quizs");
                // On précise que c'est un tableau de Quiz
                const data: Quiz[] = await res.json();

                // Si la propriété `data` est une string JSON, on la parse
                const parsedQuizs: Quiz[] = data.map((quiz) => ({
                    ...quiz,
                    data: typeof quiz.data === 'string' ? JSON.parse(quiz.data) : quiz.data,
                }));

                setQuizs(parsedQuizs);
            } catch (error) {
                console.error("Erreur fetch quizs:", error);
            } finally {
                setIsloading(false);
            }
        }
        get_quizs();
    }, [setQuizs]);


    const liste = Array.from({ length: 30 })
    if (quizs.length === 0 && !isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400 w-full" >
                <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-full mb-4">
                    <AlertCircle className="w-12 h-12 text-slate-400" />
                </div>
                <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">Aucun résultat</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Essayez une autre catégorie ou mot-clé
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
            {isLoading ?
                liste.map((skeleton, key) => (
                    <Skeleton key={key} />
                ))
                : quizs.map((quiz, k) => (
                    <QuizCard key={k} quiz={quiz} quizKey={k} />
                ))}
        </div>
    );
}

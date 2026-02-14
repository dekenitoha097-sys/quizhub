'use client'

import { QuizInput } from "@/lib/type";
import { SetStateAction } from "react";
import { CircleDot, Plus } from 'lucide-react';

type Props = {
  quizInputs: QuizInput[],
  setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>
}

const SingleCreateButton = ({ quizInputs, setQuizinputs }: Props) => {
  return (
    <button
      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-sm font-medium"
      onClick={() => {
        setQuizinputs(prev => [
          ...prev,
          {
            title: '',
            choice: ['', ''],
            trueResponse: '',
            type: 'unique'
          }
        ])
      }}
    >
      <CircleDot className="w-4 h-4" />
      Question à choix unique
    </button>
  );
}

export default SingleCreateButton;

'use client'

import { QuizInput } from "@/lib/type";
import { SetStateAction } from "react";
import { CheckSquare } from 'lucide-react';

type Props = {
  quizInputs: QuizInput[],
  setQuizinputs: React.Dispatch<SetStateAction<QuizInput[]>>
}

const MultipleCreateButton = ({ quizInputs, setQuizinputs }: Props) => {
  return (
    <button
      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-sm font-medium"
      onClick={() => {
        setQuizinputs(prev => [
          ...prev,
          {
            title: '',
            choice: [
              { proposition: '', isChecked: false },
              { proposition: '', isChecked: false }
            ],
            type: 'multiple'
          }
        ])
      }}
    >
      <CheckSquare className="w-4 h-4" />
      Question à choix multiple
    </button>
  );
}

export default MultipleCreateButton;






'use client'
import React, { useEffect, useRef } from "react";
import { QuizInput } from "@/lib/type";
import { SetStateAction } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SendBtn } from "./SendBtn";
import { Sparkles, Globe, Lock, AlertCircle } from "lucide-react";

type Props = {
    QuizInputs: QuizInput[],
    setTitle: React.Dispatch<SetStateAction<string>>,
    title: string,
    description: string,
    setDescription: React.Dispatch<SetStateAction<string>>
    valid: boolean,
    setValid: React.Dispatch<SetStateAction<boolean>>
    setVisibility: React.Dispatch<SetStateAction<string>>,
    visibility: string
    setCategory: React.Dispatch<SetStateAction<string>>;
    setDificult: React.Dispatch<SetStateAction<string>>;
    category: string;
    dificult: string
}

export const SendComponent = ({ setValid, valid, description, setDescription, title, setTitle, visibility, setVisibility, QuizInputs, category, dificult, setCategory, setDificult }: Props) => {
    const Sendref = useRef<HTMLDialogElement>(null)
    useEffect(() => {
        if (Sendref.current && valid) {
            Sendref.current?.showModal()
        }
    }, [valid])

    const categories = [
        "Tout",
        "Culture générale",
        "Histoire",
        "Géographie",
        "Sciences",
        "Mathématiques",
        "Littérature",
        "Musique",
        "Cinéma",
        "Sport",
        "Technologie",
        "Art",
        "Actualités",
        "autre"
    ];

    return (
        <div>
            {valid && (
                <dialog ref={Sendref} className="modal modal-bottom sm:modal-middle">
                    <div className="modal-box bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 border border-white/20 text-white max-w-lg">
                        {/* Header */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-3 rounded-xl shadow-lg">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">Publier votre quiz</h3>
                                <p className="text-xs text-white/60">Configurez les détails de votre quiz</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            {/* Title input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/90">
                                    Titre du quiz <span className="text-red-400">*</span>
                                </label>
                                <Input
                                    placeholder="Mon super quiz"
                                    className="w-full h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white/20"
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                                />
                            </div>

                            {/* Description input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/90">
                                    Description <span className="text-white/40">(optionnelle)</span>
                                </label>
                                <Textarea
                                    placeholder="Décrivez votre quiz en quelques mots..."
                                    className="w-full h-24 bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-xl resize-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/20"
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                                />
                            </div>

                            {/* Visibility */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 text-white/50" />
                                    <p className="text-xs text-white/50">
                                        Public : visible par tous. Privé : visible uniquement par vous.
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                        visibility === "public" 
                                            ? 'border-indigo-400 bg-indigo-500/30' 
                                            : 'border-white/20 hover:border-white/40'
                                    }`}>
                                        <input
                                            name="visibility"
                                            type="radio"
                                            value="public"
                                            checked={visibility === "public"}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setVisibility(e.target.value)}
                                            className="sr-only"
                                        />
                                        <Globe className={`w-5 h-5 ${visibility === "public" ? "text-indigo-400" : "text-white/50"}`} />
                                        <div>
                                            <span className="block font-medium text-white">Public</span>
                                            <span className="text-xs text-white/50">Visible par tous</span>
                                        </div>
                                    </label>
                                    <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                        visibility === "prive" 
                                            ? 'border-indigo-400 bg-indigo-500/30' 
                                            : 'border-white/20 hover:border-white/40'
                                    }`}>
                                        <input
                                            name="visibility"
                                            type="radio"
                                            value="prive"
                                            checked={visibility === "prive"}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setVisibility(e.target.value)}
                                            className="sr-only"
                                        />
                                        <Lock className={`w-5 h-5 ${visibility === "prive" ? "text-indigo-400" : "text-white/50"}`} />
                                        <div>
                                            <span className="block font-medium text-white">Privé</span>
                                            <span className="text-xs text-white/50">Visible par vous</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Difficulty */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/90">
                                    Difficulté
                                </label>
                                <select
                                    value={dificult}
                                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDificult(e.target.value)}
                                    className="select select-bordered w-full bg-white/10 border-white/20 text-white rounded-xl focus:ring-2 focus:ring-indigo-500"
                                >
                                    <option value="Facile" className="text-slate-800">Facile</option>
                                    <option value="Moyen" className="text-slate-800">Moyen</option>
                                    <option value="Difficile" className="text-slate-800">Difficile</option>
                                </select>
                            </div>

                            {/* Category */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/90">
                                    Catégorie <span className="text-red-400">*</span>
                                </label>
                                <select
                                    value={category}
                                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value)}
                                    className="select select-bordered w-full bg-white/10 border-white/20 text-white rounded-xl focus:ring-2 focus:ring-indigo-500"
                                >
                                    <option value="" className="text-slate-800">Choisir une catégorie</option>
                                    {categories.map((cat, k) => (
                                        <option key={k} value={cat} className="text-slate-800">
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="modal-action mt-6">
                            <form method="dialog">
                                <button
                                    className="btn btn-ghost text-white hover:bg-white/10"
                                    onClick={() => {
                                        setValid(false);
                                        setTitle("");
                                        setDescription("")
                                    }}
                                >
                                    ← Retour
                                </button>
                            </form>

                            <SendBtn 
                                title={title} 
                                description={description} 
                                visibility={visibility} 
                                QuizInputs={QuizInputs} 
                                valid={valid} 
                                dificult={dificult} 
                                category={category} 
                            />
                        </div>
                    </div>
                    <form method="dialog" className="modal-backdrop bg-black/50">
                        <button>Fermer</button>
                    </form>
                </dialog>
            )}

        </div>
    );
}

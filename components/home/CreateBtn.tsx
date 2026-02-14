"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";

interface User {
    id: string;
    name?: string;
    email?: string;
    image?: string;
}

const CreateBtn = () => {
    const [user, setUser] = useState<User | null>(null);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const router = useRouter();

    useEffect(() => {
        async function fetchUser() {
            try {
                const session = await authClient.getSession();

                if (session?.data?.user) {
                    const { id, name, email, image } = session.data.user;
                    setUser({ id, name, email, image: image as string });
                } else {
                    setUser(null);
                }
            } catch (err) {
                console.error("Erreur récupération utilisateur :", err);
                setUser(null);
            }
        }

        fetchUser();
    }, []);

    return (
        <div>
            <Button
                className="flex items-center gap-2 px-4 py-2 cursor-pointer text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 border-0 shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl"
                onClick={() => {
                    if (!user) {
                        setShowLoginModal(true);
                    } else {
                        router.push("/dashboard/quiz/create");
                    }
                }}
            >
                <PlusCircle size={20} />
                <span className="hidden sm:inline font-medium">Créer un Quiz</span>
            </Button>


            {/* Login Modal */}
            <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
                <DialogContent className="bg-white dark:bg-slate-800">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Connexion requise
                            </span>
                        </DialogTitle>
                        <DialogDescription className="text-slate-600 dark:text-slate-300">
                            Vous devez être connecté pour créer un quiz.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex justify-end gap-2">
                        <Button 
                            variant="outline" 
                            onClick={() => setShowLoginModal(false)}
                            className="cursor-pointer"
                        >
                            Annuler
                        </Button>
                        <Button
                            className="cursor-pointer text-white bg-gradient-to-r from-indigo-600 to-purple-600 border-0"
                            onClick={() => {
                                setShowLoginModal(false);
                                router.push("/sign/sign-in");
                            }}
                        >
                            Se connecter
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default CreateBtn;

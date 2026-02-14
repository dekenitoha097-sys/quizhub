import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizHub",
  description: "Plateforme de quiz interactifs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme = "light">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

'use client';
import { useState } from "react";
import Navbar from "@/components/home/NavBar";
import SideBar from "@/components/home/SideBar";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [sidebarExpanded, setSidebarExpanded] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            {/* Top Navbar */}
            <div className="fixed top-0 left-0 right-0 z-50 h-16">
                <Navbar />
            </div>

            {/* Desktop Sidebar - only visible on md+ screens */}
            <div className="hidden md:block fixed top-16 left-0 bottom-0 z-40">
                <SideBar 
                    expanded={sidebarExpanded} 
                    onToggle={() => setSidebarExpanded(!sidebarExpanded)} 
                />
            </div>

            {/* Main Content */}
            <div className="pt-16">
                <main className="p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}

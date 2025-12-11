"use client";

import { UserSidebar } from "@/components/layout/UserSidebar";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";

export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, userProfile, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        } else if (!loading && userProfile && userProfile.role !== "user") {
            // If admin tries to access user dashboard, maybe allow or redirect?
            // For strict separation:
            if (userProfile.role === 'admin') {
                router.push("/admin");
            }
        }
    }, [user, loading, userProfile, router]);

    if (loading) {
        return <div className="flex h-screen items-center justify-center">Loading...</div>;
    }

    if (!user) return null;

    return (
        <div className="flex h-screen bg-background">
            <UserSidebar />
            <main className="flex-1 overflow-y-auto bg-muted/10 p-8">
                {children}
            </main>
            <ChatWidget />
        </div>
    );
}

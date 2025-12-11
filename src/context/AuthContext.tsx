"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UserProfile } from "@/types";
import { useRouter, usePathname } from "next/navigation";

interface User {
    uid: string;
    email: string | null;
    displayName: string | null;
}

interface AuthContextType {
    user: User | null;
    userProfile: UserProfile | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    signInWithEmail: (email: string, pass: string) => Promise<void>;
    signUpWithEmail: (email: string, pass: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    userProfile: null,
    loading: true,
    signInWithGoogle: async () => { },
    signInWithEmail: async () => { },
    signUpWithEmail: async () => { },
    logout: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch("/api/auth/me");
                if (res.ok) {
                    const data = await res.json();
                    if (data.user) {
                        setUser({
                            uid: data.user.uid,
                            email: data.user.email,
                            displayName: data.user.displayName
                        });
                        setUserProfile(data.user);
                    } else {
                        setUser(null);
                        setUserProfile(null);
                    }
                } else {
                    setUser(null);
                    setUserProfile(null);
                }
            } catch (error) {
                console.error("Auth check failed", error);
                setUser(null);
                setUserProfile(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    // Protect routes
    useEffect(() => {
        if (!loading && !user && pathname?.startsWith("/dashboard")) {
            router.push("/login");
        }
    }, [user, loading, pathname, router]);

    const signInWithGoogle = async () => {
        console.warn("Google Auth not implemented yet");
        alert("Google Sign-In is coming soon!");
    };

    const signInWithEmail = async (email: string, pass: string) => {
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password: pass }),
            });

            const data = await res.json();

            if (!res.ok) {
                // Show user-friendly error message from backend
                const toast = (await import("react-hot-toast")).default;
                toast.error(data.message || "Invalid email or password");
                return;
            }

            // Update auth state
            setUser({
                uid: data.user.uid,
                email: data.user.email,
                displayName: data.user.displayName
            });
            setUserProfile(data.user);

            // Show success notifications
            const toast = (await import("react-hot-toast")).default;
            toast.success("Logged in successfully!");

            if (data.firstLogin) {
                toast.success("Welcome to the platform 🎉", {
                    duration: 4000,
                });
            }

            // Redirect to dashboard
            router.push("/dashboard");
        } catch (error) {
            // Handle network or unexpected errors
            const toast = (await import("react-hot-toast")).default;
            toast.error("Network error. Check your internet connection.");
            console.error("Login error:", error);
        }
    };


    const signUpWithEmail = async (email: string, pass: string, name: string) => {
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password: pass }),
            });

            const data = await res.json();

            if (!res.ok) {
                const toast = (await import("react-hot-toast")).default;
                toast.error(data.message || "Registration failed");
                return;
            }

            // Show success message
            const toast = (await import("react-hot-toast")).default;
            toast.success("Account created successfully!");

            // Auto login after signup
            await signInWithEmail(email, pass);
        } catch (error) {
            const toast = (await import("react-hot-toast")).default;
            toast.error("Network error. Check your internet connection.");
            console.error("Signup error:", error);
        }
    };


    const logout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST" });
            setUser(null);
            setUserProfile(null);
            router.push("/login");
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, userProfile, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

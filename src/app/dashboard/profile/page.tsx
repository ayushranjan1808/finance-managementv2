"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
    const { user, userProfile } = useAuth();
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [currency, setCurrency] = useState("USD");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (userProfile) {
            setDisplayName(userProfile.displayName || "");
            setEmail(userProfile.email || "");
            setCurrency(userProfile.currency || "USD");
        }
    }, [userProfile]);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("/api/user/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ displayName, currency }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to update profile");
            }

            setMessage("Profile updated successfully!");
            // Optionally update context user
        } catch (error: any) {
            console.error("Error updating profile:", error);
            setMessage(error.message || "Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">User Profile</h2>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    value={email}
                                    disabled
                                    className="bg-muted"
                                />
                                <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="displayName">Display Name</Label>
                                <Input
                                    id="displayName"
                                    value={displayName}
                                    onChange={(e) => setDisplayName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="currency">Preferred Currency</Label>
                                <Input
                                    id="currency"
                                    value={currency}
                                    onChange={(e) => setCurrency(e.target.value)}
                                    placeholder="USD, EUR, etc."
                                />
                            </div>

                            {message && (
                                <p className={`text-sm ${message.includes("success") ? "text-green-600" : "text-red-600"}`}>
                                    {message}
                                </p>
                            )}

                            <Button type="submit" disabled={loading}>
                                {loading ? "Saving..." : "Save Changes"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Account Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h3 className="text-sm font-medium">Password</h3>
                            <Button variant="outline" className="w-full justify-start">
                                Change Password
                            </Button>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-sm font-medium">Notifications</h3>
                            <Button variant="outline" className="w-full justify-start">
                                Manage Notification Preferences
                            </Button>
                        </div>
                        <div className="space-y-2 pt-4">
                            <h3 className="text-sm font-medium text-destructive">Danger Zone</h3>
                            <Button variant="destructive" className="w-full justify-start">
                                Delete Account
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

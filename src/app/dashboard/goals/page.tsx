"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGoals, addGoal, deleteGoal, updateGoal } from "@/lib/db";
import { Goal } from "@/types";
import { Trash2, Plus, Minus } from "lucide-react";

export default function GoalsPage() {
    const { user } = useAuth();
    const [goals, setGoals] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [name, setName] = useState("");
    const [targetAmount, setTargetAmount] = useState("");
    const [targetDate, setTargetDate] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const fetchGoals = async () => {
        if (!user) return;
        try {
            const res = await fetch("/api/goals");
            if (res.ok) {
                const data = await res.json();
                setGoals(data);
            }
        } catch (error) {
            console.error("Error fetching goals:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoals();
    }, [user]);

    const handleAddGoal = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setSubmitting(true);

        try {
            const res = await fetch("/api/goals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    targetAmount: parseFloat(targetAmount),
                    targetDate
                }),
            });

            if (!res.ok) throw new Error("Failed to create goal");

            // Reset form
            setName("");
            setTargetAmount("");
            setTargetDate("");

            // Refresh list
            fetchGoals();
        } catch (error) {
            console.error("Error adding goal:", error);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this goal?")) return;
        try {
            const res = await fetch(`/api/goals/${id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to delete goal");
            fetchGoals();
        } catch (error) {
            console.error("Error deleting goal:", error);
        }
    };

    const updateProgress = async (goal: Goal, amount: number) => {
        if (!goal._id) return;
        // Placeholder
        console.log("Update goal not implemented yet");
    };

    const formatDate = (date: { seconds: number } | Date | string) => {
        if (!date) return 'N/A';
        if (typeof date === 'string') return new Date(date).toLocaleDateString();
        if ('seconds' in date) return new Date(date.seconds * 1000).toLocaleDateString();
        return (date as Date).toLocaleDateString();
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Financial Goals</h2>

            <div className="grid gap-6 md:grid-cols-12">
                {/* Goal Creation Form */}
                <Card className="md:col-span-4 h-fit">
                    <CardHeader>
                        <CardTitle>Set New Goal</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAddGoal} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Goal Name</Label>
                                <Input
                                    id="name"
                                    placeholder="e.g. New Car, Vacation"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="targetAmount">Target Amount</Label>
                                <Input
                                    id="targetAmount"
                                    type="number"
                                    step="0.01"
                                    placeholder="0.00"
                                    required
                                    value={targetAmount}
                                    onChange={(e) => setTargetAmount(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="targetDate">Target Date</Label>
                                <Input
                                    id="targetDate"
                                    type="date"
                                    required
                                    value={targetDate}
                                    onChange={(e) => setTargetDate(e.target.value)}
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={submitting}>
                                {submitting ? "Creating..." : "Set Goal"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Goals List */}
                <div className="md:col-span-8 space-y-4">
                    {loading ? (
                        <div>Loading goals...</div>
                    ) : goals.length === 0 ? (
                        <Card>
                            <CardContent className="p-6 text-center text-muted-foreground">
                                No goals set yet. Start planning for your future!
                            </CardContent>
                        </Card>
                    ) : (
                        goals.map((goal) => {
                            const percentage = Math.min(((goal.currentAmount || 0) / (goal.targetAmount || 1)) * 100, 100);

                            return (
                                <Card key={goal._id}>
                                    <CardHeader className="pb-2">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg font-medium">{goal.name}</CardTitle>
                                            <Button variant="ghost" size="sm" onClick={() => handleDelete(goal._id)}>
                                                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-medium">
                                                    ${(goal.currentAmount || 0).toFixed(2)} saved
                                                </span>
                                                <span className="text-muted-foreground">
                                                    Target: ${(goal.targetAmount || 0).toFixed(2)} by {formatDate(goal.targetDate)}
                                                </span>
                                            </div>

                                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary transition-all duration-500"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <p className="text-xs text-muted-foreground">
                                                    {percentage.toFixed(1)}% completed
                                                </p>
                                                <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" onClick={() => updateProgress(goal, -100)}>
                                                        <Minus className="h-3 w-3 mr-1" /> $100
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => updateProgress(goal, 100)}>
                                                        <Plus className="h-3 w-3 mr-1" /> $100
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}

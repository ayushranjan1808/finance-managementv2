"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch"; // Need to create this or use checkbox
import { Shield, Lock, Key, AlertTriangle } from "lucide-react";

export default function SecurityPage() {
    const [twoFactor, setTwoFactor] = useState(false);
    const [auditLog, setAuditLog] = useState(true);
    const [ipRestriction, setIpRestriction] = useState(false);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Security Settings</h2>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            General Security
                        </CardTitle>
                        <CardDescription>
                            Configure global security policies for the platform.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between space-x-2">
                            <Label htmlFor="2fa" className="flex flex-col space-y-1">
                                <span>Enforce 2FA</span>
                                <span className="font-normal text-xs text-muted-foreground">
                                    Require Two-Factor Authentication for all admin accounts.
                                </span>
                            </Label>
                            <Button
                                variant={twoFactor ? "default" : "outline"}
                                onClick={() => setTwoFactor(!twoFactor)}
                                size="sm"
                            >
                                {twoFactor ? "Enabled" : "Disabled"}
                            </Button>
                        </div>
                        <div className="flex items-center justify-between space-x-2">
                            <Label htmlFor="audit" className="flex flex-col space-y-1">
                                <span>Audit Logging</span>
                                <span className="font-normal text-xs text-muted-foreground">
                                    Log all sensitive actions performed by admins.
                                </span>
                            </Label>
                            <Button
                                variant={auditLog ? "default" : "outline"}
                                onClick={() => setAuditLog(!auditLog)}
                                size="sm"
                            >
                                {auditLog ? "Enabled" : "Disabled"}
                            </Button>
                        </div>
                        <div className="flex items-center justify-between space-x-2">
                            <Label htmlFor="ip" className="flex flex-col space-y-1">
                                <span>IP Restriction</span>
                                <span className="font-normal text-xs text-muted-foreground">
                                    Restrict admin access to whitelisted IP addresses.
                                </span>
                            </Label>
                            <Button
                                variant={ipRestriction ? "default" : "outline"}
                                onClick={() => setIpRestriction(!ipRestriction)}
                                size="sm"
                            >
                                {ipRestriction ? "Enabled" : "Disabled"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Lock className="h-5 w-5" />
                            Password Policy
                        </CardTitle>
                        <CardDescription>
                            Set requirements for user passwords.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label>Minimum Length</Label>
                            <div className="p-2 border rounded-md bg-muted text-sm">8 characters</div>
                        </div>
                        <div className="grid gap-2">
                            <Label>Complexity</Label>
                            <div className="p-2 border rounded-md bg-muted text-sm">Requires uppercase, lowercase, number, and symbol</div>
                        </div>
                        <div className="grid gap-2">
                            <Label>Expiration</Label>
                            <div className="p-2 border rounded-md bg-muted text-sm">Passwords expire every 90 days</div>
                        </div>
                        <Button variant="outline" className="w-full">Edit Policy</Button>
                    </CardContent>
                </Card>

                <Card className="md:col-span-2 border-destructive/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-destructive">
                            <AlertTriangle className="h-5 w-5" />
                            Emergency Actions
                        </CardTitle>
                        <CardDescription>
                            Critical actions for system emergencies.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex gap-4">
                        <Button variant="destructive">Lock All Accounts</Button>
                        <Button variant="destructive">Force Password Reset</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

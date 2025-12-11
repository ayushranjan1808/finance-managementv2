"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Settings, Mail, Globe, Database } from "lucide-react";

export default function AdminSettingsPage() {
    const [siteName, setSiteName] = useState("SmartBudget");
    const [supportEmail, setSupportEmail] = useState("support@smartbudget.com");
    const [maintenanceMode, setMaintenanceMode] = useState(false);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">System Settings</h2>

            <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>General</CardTitle>
                            <CardDescription>Basic site configuration.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="siteName">Site Name</Label>
                                <Input
                                    id="siteName"
                                    value={siteName}
                                    onChange={(e) => setSiteName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="supportEmail">Support Email</Label>
                                <Input
                                    id="supportEmail"
                                    value={supportEmail}
                                    onChange={(e) => setSupportEmail(e.target.value)}
                                />
                            </div>
                            <Button>Save Changes</Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-8 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Maintenance</CardTitle>
                            <CardDescription>Control system availability.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Maintenance Mode</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Disable access for all non-admin users.
                                    </p>
                                </div>
                                <Button
                                    variant={maintenanceMode ? "destructive" : "outline"}
                                    onClick={() => setMaintenanceMode(!maintenanceMode)}
                                >
                                    {maintenanceMode ? "Active" : "Inactive"}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Data Management</CardTitle>
                            <CardDescription>Backup and retention settings.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Data Retention Period</Label>
                                <Select>
                                    <option>1 Year</option>
                                    <option>3 Years</option>
                                    <option>5 Years</option>
                                    <option>Indefinite</option>
                                </Select>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button variant="outline">
                                    <Database className="mr-2 h-4 w-4" />
                                    Export All Data
                                </Button>
                                <Button variant="outline">
                                    <Globe className="mr-2 h-4 w-4" />
                                    View System Logs
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

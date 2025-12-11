"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ShieldCheck, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <span>SmartBudget</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-24 space-y-8 text-center md:py-32">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Take Control of Your Money with <span className="text-primary">SmartBudget</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            Track daily expenses, create budgets, and set financial goals.
            The simple, professional way to manage your personal finances.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Log In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-card rounded-xl shadow-sm border">
              <div className="p-3 bg-primary/10 rounded-full">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Track Expenses</h3>
              <p className="text-muted-foreground">
                Easily record your daily spending and categorize transactions to see where your money goes.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-card rounded-xl shadow-sm border">
              <div className="p-3 bg-primary/10 rounded-full">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Manage Budgets</h3>
              <p className="text-muted-foreground">
                Set monthly or weekly budgets for different categories and get alerts when you're close to the limit.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-card rounded-xl shadow-sm border">
              <div className="p-3 bg-primary/10 rounded-full">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your financial data is encrypted and secure. We prioritize your privacy and data protection.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="container py-12 md:py-24 lg:py-32">
          <h2 className="text-3xl font-bold text-center mb-12">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary/20">1</div>
              <h3 className="text-xl font-bold">Sign Up</h3>
              <p className="text-muted-foreground">&quot;I love the goals feature. It helped me save for my dream vacation in just 6 months!&quot;</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary/20">2</div>
              <h3 className="text-xl font-bold">Add Expenses</h3>
              <p className="text-muted-foreground">Log your daily spending and income.</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary/20">3</div>
              <h3 className="text-xl font-bold">Track Progress</h3>
              <p className="text-muted-foreground">View reports and stay on budget.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © 2024 SmartBudget. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
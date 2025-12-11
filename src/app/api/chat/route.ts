import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import {
    getTodayExpense,
    getMonthlyExpense,
    getBudgetStatus,
    getGoalProgress,
    getRecentExpenses
} from "@/lib/chat/data-helpers";
import User from "@/models/User";
import { connectDB } from "@/lib/mongodb";

const JWT_SECRET = process.env.JWT_SECRET || "default_secret_key_change_me";

export async function POST(req: NextRequest) {
    try {
        // 1. Authenticate
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        let decoded: any;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return NextResponse.json({ message: "Invalid token" }, { status: 401 });
        }

        const userId = decoded.userId;

        // 2. Parse Request
        const body = await req.json();
        const userMessage = body.message;

        if (!userMessage) {
            return NextResponse.json({ message: "Message is required" }, { status: 400 });
        }

        // 3. Fetch Data
        await connectDB();
        const user = await User.findById(userId).select("name currency");

        const [today, monthly, budgets, goals, recent] = await Promise.all([
            getTodayExpense(userId),
            getMonthlyExpense(userId),
            getBudgetStatus(userId),
            getGoalProgress(userId),
            getRecentExpenses(userId)
        ]);

        // 4. Construct System Prompt
        const currency = user?.currency || "USD";
        const prompt = `
You are a smart, friendly personal finance assistant for ${user?.name || "User"}.
Your goal is to help them manage their finances, track expenses, and stay on budget.

Current Financial Context:
- Currency: ${currency}
- Today's Spending: ${today.total} ${currency} (${today.count} transactions)
- Monthly Spending: ${monthly.total} ${currency}
- Monthly Breakdown: ${JSON.stringify(monthly.byCategory)}
- Budgets: ${JSON.stringify(budgets)}
- Goals: ${JSON.stringify(goals)}
- Recent Transactions (Last 5): ${JSON.stringify(recent)}

User Query: "${userMessage}"

Instructions:
1. Analyze the user's query and the provided context.
2. Provide a helpful, concise, and friendly response.
3. If the user asks about specific data (e.g., "how much did I spend on food?"), use the context to answer.
4. If the user asks for advice, provide simple, actionable tips based on their spending.
5. If the user asks for a specific action or to see more details or a specific page, suggest navigation.
   - For expenses: /dashboard/expenses
   - For budgets: /dashboard/budgets
   - For goals: /dashboard/goals
   - For dashboard: /dashboard

Response Format:
You must return a JSON object with the following structure:
{
  "message": "Your response text here...",
  "navigateTo": "/path/to/page" (optional, only if relevant)
}
Do not include any markdown formatting (like \`\`\`json) in the response, just the raw JSON string.
`;

        // 5. Call Gemini API
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey || apiKey.includes("DUMMY") || apiKey.includes("REPLACE_WITH_REAL_GEMINI_API_KEY")) {
            return NextResponse.json({
                message: "AI service is not configured. Please set a valid API Key in .env.local."
            });
        }

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Gemini API Error:", errorData);
            return NextResponse.json({ message: "Sorry, I'm having trouble connecting to my brain right now." });
        }

        const data = await response.json();
        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!aiText) {
            return NextResponse.json({ message: "I didn't understand that. Could you try again?" });
        }

        // Parse AI JSON response
        try {
            // Clean up potential markdown code blocks if the AI adds them despite instructions
            const cleanJson = aiText.replace(/```json/g, "").replace(/```/g, "").trim();
            const parsed = JSON.parse(cleanJson);
            return NextResponse.json(parsed);
        } catch (e) {
            console.error("Failed to parse AI response:", aiText);
            // Fallback if JSON parsing fails
            return NextResponse.json({ message: aiText });
        }

    } catch (error) {
        console.error("Chat API Error:", error);
        return NextResponse.json({ message: "Sorry, something went wrong internally." }, { status: 500 });
    }
}

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started
# 📊 Personal Finance Management System (Next.js + MongoDB)

A complete **personal finance management platform** built with **Next.js 16, TypeScript, MongoDB, Mongoose, JWT Auth**, and modern UI components.  
The system provides secure user authentication, expense tracking, budgeting, goal planning, reports, AI chatbot assistance, and real-time financial insights with charts.

---

## 🚀 Features

### 🔐 **User Authentication**
- Secure user signup & login
- JWT-based authentication
- Protected API routes
- User profile management

### 💸 **Expense Management**
- Add, update, delete, and view expenses
- Auto-categorization support
- Recent transactions table
- Category-wise breakdown

### 📅 **Budget Management**
- Create monthly/weekly budgets
- Track category-wise budget limits
- Automatic validation & warnings

### 🎯 **Financial Goals**
- Set savings goals
- Track progress visually
- Edit and delete goals

### 📈 **Advanced Dashboard with Charts**
Built using **Recharts**:

- **Monthly Expense Trend (Line Chart)**
- **Category-wise Spending (Pie Chart)**
- **Portfolio Growth / Savings Trend (Line Chart)**  
  (Uses a projected monthly income to compute savings)

### 🤖 **AI Chatbot (Gemini Powered)**
- Helps users navigate the platform
- Answers queries about expenses, budgets, goals
- Provides financial suggestions
- Uses MongoDB data insights

### 🔍 **Reports & Analytics**
- Expense summaries
- Budget vs. Spending comparison
- Goal progress overview

---

## 🛠️ Tech Stack

### **Frontend**
- Next.js 16 (App Router)
- TypeScript
- TailwindCSS
- Recharts

### **Backend**
- Next.js API Routes
- MongoDB + Mongoose
- JWT Authentication
- Secure server-side session validation

### **AI**
- Google Gemini API (Securely stored in `.env.local`)

---

## 📂 Project Structure

src/
├── app/
│ ├── login/
│ ├── signup/
│ ├── dashboard/
│ │ ├── budgets/
│ │ ├── expenses/
│ │ ├── goals/
│ │ ├── reports/
│ │ └── profile/
│ ├── api/
│ │ ├── auth/
│ │ ├── expenses/
│ │ ├── budgets/
│ │ ├── goals/
│ │ ├── transactions/
│ │ └── user/
│ └── layout.tsx
│
├── components/
│ ├── dashboard/
│ │ ├── DashboardCharts.tsx
│ │ ├── PortfolioGrowthChart.tsx
│ │ └── OverviewCards.tsx
│ ├── chat/
│ │ └── ChatWidget.tsx
│ ├── transactions/
│ └── ui/
│
├── lib/
│ ├── mongodb.ts
│ ├── db.ts
│ └── utils.ts
│
├── models/
│ ├── User.ts
│ ├── Expense.ts
│ ├── Budget.ts
│ ├── Goal.ts
│ └── Transaction.ts

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

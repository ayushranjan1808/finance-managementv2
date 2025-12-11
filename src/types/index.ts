export interface UserProfile {
    uid: string;
    email: string;
    displayName: string;
    role: 'admin' | 'user';
    currency: string;
    createdAt: Date;
    preferences?: {
        theme: 'light' | 'dark';
        notifications: boolean;
    };
}

export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id?: string;
    userId: string;
    type: TransactionType;
    amount: number;
    category: string;
    subcategory?: string;
    date: Date;
    description: string;
    isRecurring?: boolean;
    createdAt?: Date;
}

export interface Budget {
    _id: string;
    id?: string;
    userId: string;
    category: string;
    limitAmount: number;
    period: string;
    createdAt: Date;
}

export interface Goal {
    _id: string;
    id?: string;
    userId: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    targetDate: Date;
    createdAt: Date;
}

export interface SystemSettings {
    currency: string;
    defaultCategories: string[];
    budgetPeriods: string[];
}

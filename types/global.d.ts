// Export enums first (outside declare global)
import { z } from "zod/index";
import { accountSchema } from "@/app/lib/schema";

export enum AccountType {
  CURRENT = "CURRENT",
  SAVINGS = "SAVINGS",
}

export enum TransactionType {
  INCOME = "INCOME",
  EXPENSE = "EXPENSE",
}

export enum RecurrenceInterval {
  DAILY = "DAILY",
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
  YEARLY = "YEARLY",
}

// Then declare global types
declare global {
  type AccountFormData = z.infer<typeof accountSchema>;

  type UserData = {
    id: string;
    clerkUserId: string;
    email: string;
    name?: string;
    imageUrl?: string;
    transactions: TransactionData[];
    accounts: AccountData[];
    budgets: BudgetData[];
    createdAt: Date;
    updatedAt: Date;
  };

  type AccountData = {
    id: string;
    name: string;
    type: AccountType;
    balance: number;
    isDefault: boolean;
    userId: string;
    user: UserData;
    transactions: TransactionData[];
    createdAt: Date;
    updatedAt: Date;
  };

  type TransactionData = {
    id: string;
    type: TransactionType;
    amount: number;
    description?: string;
    date: Date;
    category: string;
    receiptUrl?: string;
    isRecurring: boolean;
    recurrenceInterval?: RecurrenceInterval; // only used if isRecurring is true
    nextRecurringDate?: Date; // next date for the recurring transaction
    lastProcessed?: Date; // last date the recurring transaction was processed
    status: TransactionStatus;
    userId: string;
    user: UserData;
    accountId: string;
    account: AccountData;
    createdAt: Date;
    updatedAt: Date;
  };

  type BudgetData = {
    id: string;
    amount: number;
    lastAlertSent?: Date; // track when the last alert was sent
    userId: string;
    user: UserData;
    createdAt: Date;
    updatedAt: Date;
  };
}

export {};

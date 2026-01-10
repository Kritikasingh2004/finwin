"use server";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createAccount(data: AccountFormData) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await prisma.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    const numberBalance = Number(data.balance);

    if (isNaN(numberBalance)) {
      throw new Error("Invalid balance amount");
    }

    // Check if this is user's first account
    const existingAccounts = await prisma.account.findMany({
      where: { userId: user.id },
    });

    const shouldBeDefault =
      existingAccounts.length === 0 ? true : data.isDefault;

    if (shouldBeDefault) {
      await prisma.account.updateMany({
        where: { userId: user.id, isDefault: true },
        data: { isDefault: false },
      });
    }

    const newAccount = await prisma.account.create({
      data: {
        ...data,
        balance: numberBalance,
        isDefault: shouldBeDefault,
        userId: user.id,
      },
    });

    const account = {
      ...newAccount,
      balance: Number(newAccount.balance),
    };

    revalidatePath("/dashboard");

    return { success: true, data: account };
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to create account",
    );
  }
}

export async function getUserAccounts() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  try {
    const accounts = await prisma.account.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: {
            transactions: true,
          },
        },
      },
    });

    return accounts.map((account) => ({
      ...account,
      balance: Number(account.balance),
    }));
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to fetch accounts",
    );
  }
}

export async function getDashboardData() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  try {
    // Get all user transactions with account information
    const transactions = await prisma.transaction.findMany({
      where: { userId: user.id },
      orderBy: { date: "desc" },
      include: {
        account: {
          select: {
            name: true,
            type: true,
          },
        },
      },
    });

    // Convert Decimal amounts to numbers
    return transactions.map((transaction) => ({
      ...transaction,
      amount: Number(transaction.amount),
    }));
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to fetch dashboard data",
    );
  }
}

import { prisma } from "./prisma";
import { CREDIT_COSTS, GenerationType } from "./openai";

export async function deductCredits(
  userId: string,
  generationType: GenerationType
): Promise<{ success: boolean; remainingCredits: number; message?: string }> {
  const cost = CREDIT_COSTS[generationType];
  
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return { success: false, remainingCredits: 0, message: "User not found" };
  }

  // Check if user has unlimited credits (business tier)
  if (user.subscriptionTier === "business" && user.subscriptionStatus === "active") {
    return { success: true, remainingCredits: -1 }; // -1 indicates unlimited
  }

  if (user.credits < cost) {
    return {
      success: false,
      remainingCredits: user.credits,
      message: `Insufficient credits. Required: ${cost}, Available: ${user.credits}`,
    };
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      credits: {
        decrement: cost,
      },
      creditsUsed: {
        increment: cost,
      },
    },
  });

  // Log usage
  await prisma.usageLog.create({
    data: {
      userId,
      action: generationType,
      creditsUsed: cost,
      metadata: { type: generationType },
    },
  });

  return { success: true, remainingCredits: updatedUser.credits };
}

export async function getUserCredits(userId: string): Promise<number> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true, subscriptionTier: true, subscriptionStatus: true },
  });

  if (!user) return 0;

  if (user.subscriptionTier === "business" && user.subscriptionStatus === "active") {
    return -1; // Unlimited
  }

  return user.credits;
}

export async function resetMonthlyCredits(): Promise<void> {
  const plans = await prisma.pricingPlan.findMany();
  
  for (const plan of plans) {
    await prisma.user.updateMany({
      where: { subscriptionTier: plan.tier },
      data: { credits: plan.credits },
    });
  }
}

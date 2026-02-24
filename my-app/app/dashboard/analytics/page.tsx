import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard";

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  // Get usage statistics
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [totalGenerations, usageByType, recentUsage] = await Promise.all([
    prisma.generation.count({
      where: { userId: session.user.id },
    }),
    prisma.generation.groupBy({
      by: ["type"],
      where: { userId: session.user.id },
      _count: { id: true },
    }),
    prisma.generation.findMany({
      where: {
        userId: session.user.id,
        createdAt: { gte: thirtyDaysAgo },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);

  const totalCreditsUsed = await prisma.usageLog.aggregate({
    where: { userId: session.user.id },
    _sum: { creditsUsed: true },
  });

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Analytics"
        text="View your usage statistics and generation history."
      />

      <AnalyticsDashboard
        totalGenerations={totalGenerations}
        usageByType={usageByType}
        recentUsage={recentUsage}
        totalCreditsUsed={totalCreditsUsed._sum.creditsUsed || 0}
      />
    </DashboardShell>
  );
}

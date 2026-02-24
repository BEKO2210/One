import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { CreditUsage } from "@/components/dashboard/credit-usage";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      generations: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
      _count: {
        select: {
          generations: true,
        },
      },
    },
  });

  if (!user) {
    redirect("/auth/signin");
  }

  const stats = {
    totalGenerations: user._count.generations,
    creditsRemaining: user.credits,
    creditsUsed: user.creditsUsed,
    subscriptionTier: user.subscriptionTier,
  };

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Dashboard"
        text="Welcome back! Here's an overview of your account."
      />

      <div className="grid gap-6">
        <StatsCards stats={stats} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuickActions />
          </div>
          <div>
            <CreditUsage
              credits={user.credits}
              creditsUsed={user.creditsUsed}
              tier={user.subscriptionTier}
            />
          </div>
        </div>

        <RecentActivity generations={user.generations} />
      </div>
    </DashboardShell>
  );
}

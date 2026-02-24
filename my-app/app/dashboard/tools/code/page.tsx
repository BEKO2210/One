import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { CodeGenerator } from "@/components/tools/code-generator";

export default async function CodeToolPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      credits: true,
      subscriptionTier: true,
      subscriptionStatus: true,
    },
  });

  if (!user) {
    redirect("/auth/signin");
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="AI Code Assistant"
        text="Write, debug, and optimize code with AI assistance."
      />

      <CodeGenerator
        credits={user.credits}
        tier={user.subscriptionTier}
        subscriptionStatus={user.subscriptionStatus}
      />
    </DashboardShell>
  );
}

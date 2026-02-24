import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ApiKeysList } from "@/components/api-keys/api-keys-list";

export default async function ApiKeysPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const apiKeys = await prisma.apiKey.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardShell>
      <DashboardHeader
        heading="API Keys"
        text="Manage your API keys for programmatic access."
      />

      <ApiKeysList apiKeys={apiKeys} />
    </DashboardShell>
  );
}

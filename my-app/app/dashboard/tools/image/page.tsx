import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ImageGenerator } from "@/components/tools/image-generator";

export default async function ImageToolPage() {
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
        heading="AI Image Generator"
        text="Create stunning images from text descriptions using DALL-E 3."
      />

      <ImageGenerator
        credits={user.credits}
        tier={user.subscriptionTier}
        subscriptionStatus={user.subscriptionStatus}
      />
    </DashboardShell>
  );
}

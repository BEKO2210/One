"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Image, FileText, Code, Zap } from "lucide-react";

interface StatsCardsProps {
  stats: {
    totalGenerations: number;
    creditsRemaining: number;
    creditsUsed: number;
    subscriptionTier: string;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Generations",
      value: stats.totalGenerations.toLocaleString(),
      icon: Zap,
      description: "All time creations",
    },
    {
      title: "Credits Remaining",
      value: stats.creditsRemaining === -1 ? "∞" : stats.creditsRemaining.toLocaleString(),
      icon: Image,
      description: stats.creditsRemaining === -1 ? "Unlimited" : "Available to use",
    },
    {
      title: "Credits Used",
      value: stats.creditsUsed.toLocaleString(),
      icon: FileText,
      description: "This month",
    },
    {
      title: "Plan",
      value: stats.subscriptionTier.charAt(0).toUpperCase() + stats.subscriptionTier.slice(1),
      icon: Code,
      description: "Current subscription",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

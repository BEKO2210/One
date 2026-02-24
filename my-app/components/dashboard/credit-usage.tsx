"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface CreditUsageProps {
  credits: number;
  creditsUsed: number;
  tier: string;
}

export function CreditUsage({ credits, creditsUsed, tier }: CreditUsageProps) {
  const isUnlimited = credits === -1;
  const totalCredits = isUnlimited ? creditsUsed + 1000 : credits + creditsUsed;
  const percentage = isUnlimited ? 100 : Math.round((creditsUsed / totalCredits) * 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Credit Usage</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Used</span>
          <span className="font-medium">
            {isUnlimited ? "∞" : `${creditsUsed} / ${totalCredits}`}
          </span>
        </div>
        
        <Progress value={isUnlimited ? 100 : percentage} className="h-2" />
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Remaining</span>
          <span className="font-medium">
            {isUnlimited ? "Unlimited" : credits}
          </span>
        </div>

        <div className="pt-2">
          <Link href="/dashboard/billing">
            <Button variant="outline" className="w-full">
              {tier === "free" ? "Upgrade Plan" : "Manage Subscription"}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

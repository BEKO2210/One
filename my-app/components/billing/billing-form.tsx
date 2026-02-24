"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Check, Loader2, CreditCard, Sparkles } from "lucide-react";
import { format } from "date-fns";

interface BillingFormProps {
  user: {
    subscriptionTier: string;
    subscriptionStatus: string;
    stripeCustomerId: string | null;
    currentPeriodEnd: Date | null;
    credits: number;
  };
  plans: Array<{
    id: string;
    name: string;
    tier: string;
    price: number;
    description: string;
    features: string[];
    credits: number;
    isPopular: boolean;
    stripePriceId: string | null;
  }>;
}

export function BillingForm({ user, plans }: BillingFormProps) {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleSubscribe = async (priceId: string) => {
    try {
      setIsLoading(priceId);

      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create checkout session");
      }

      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
      setIsLoading(null);
    }
  };

  const handleManageSubscription = async () => {
    try {
      setIsLoading("portal");

      const response = await fetch("/api/stripe/portal", {
        method: "POST",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create portal session");
      }

      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
      setIsLoading(null);
    }
  };

  const formatPrice = (price: number) => {
    if (price === 0) return "Free";
    return `$${(price / 100).toFixed(0)}/month`;
  };

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle>Current Plan</CardTitle>
          <CardDescription>You are currently on the {user.subscriptionTier} plan.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold capitalize">{user.subscriptionTier}</span>
                {user.subscriptionStatus === "active" && (
                  <Badge variant="default" className="bg-green-500">Active</Badge>
                )}
              </div>
              <p className="text-muted-foreground">
                {user.credits === -1 ? "Unlimited credits" : `${user.credits} credits remaining`}
              </p>
            </div>
            
            {user.stripeCustomerId && (
              <Button
                variant="outline"
                onClick={handleManageSubscription}
                disabled={isLoading === "portal"}
              >
                {isLoading === "portal" ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <CreditCard className="mr-2 h-4 w-4" />
                )}
                Manage Subscription
              </Button>
            )}
          </div>

          {user.currentPeriodEnd && (
            <p className="text-sm text-muted-foreground">
              Your subscription renews on {format(new Date(user.currentPeriodEnd), "MMMM d, yyyy")}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Available Plans */}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const isCurrentPlan = user.subscriptionTier === plan.tier;
          
          return (
            <Card key={plan.id} className={isCurrentPlan ? "border-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{plan.name}</CardTitle>
                  {plan.isPopular && (
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <span className="text-3xl font-bold">{formatPrice(plan.price)}</span>
                </div>

                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {isCurrentPlan ? (
                  <Button className="w-full" disabled>
                    Current Plan
                  </Button>
                ) : plan.price > 0 ? (
                  <Button
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500"
                    onClick={() => plan.stripePriceId && handleSubscribe(plan.stripePriceId)}
                    disabled={isLoading === plan.stripePriceId || !plan.stripePriceId}
                  >
                    {isLoading === plan.stripePriceId ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    Upgrade
                  </Button>
                ) : (
                  <Button className="w-full" variant="outline" disabled>
                    Free Plan
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

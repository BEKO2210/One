"use client";

import { motion } from "framer-motion";
import { PRICING_PLANS } from "@/lib/constants";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSession, signIn } from "next-auth/react";
import Link from "next/link";

export function Pricing() {
  const { data: session } = useSession();

  const formatPrice = (price: number) => {
    if (price === 0) return "Free";
    return `$${(price / 100).toFixed(0)}`;
  };

  return (
    <section id="pricing" className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4"
          >
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Pricing
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Start free, upgrade when you need more. No hidden fees, cancel anytime.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-2xl border ${
                plan.isPopular
                  ? "border-primary shadow-xl scale-105 bg-card"
                  : "bg-card/50"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{formatPrice(plan.price)}</span>
                  {plan.price > 0 && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {plan.credits === -1
                    ? "Unlimited credits"
                    : `${plan.credits.toLocaleString()} credits/month`}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {session ? (
                <Link href="/dashboard/billing">
                  <Button
                    className={`w-full ${
                      plan.isPopular
                        ? "bg-gradient-to-r from-purple-500 to-pink-500"
                        : ""
                    }`}
                    variant={plan.isPopular ? "default" : "outline"}
                  >
                    {plan.price === 0 ? "Get Started" : "Upgrade"}
                  </Button>
                </Link>
              ) : (
                <Button
                  onClick={() => signIn()}
                  className={`w-full ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-purple-500 to-pink-500"
                      : ""
                  }`}
                  variant={plan.isPopular ? "default" : "outline"}
                >
                  {plan.price === 0 ? "Get Started" : "Upgrade"}
                </Button>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12 text-sm text-muted-foreground"
003e
          Need a custom plan?{" "}
          <a href="mailto:enterprise@neuralforge.ai" className="text-primary hover:underline">
            Contact our sales team
          </a>
        </motion.div>
      </div>
    </section>
  );
}

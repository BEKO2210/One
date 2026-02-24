import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create pricing plans
  const plans = [
    {
      name: "Free",
      tier: "free",
      price: 0,
      description: "Perfect for getting started",
      features: [
        "100 credits per month",
        "Basic AI text generation",
        "Standard quality images",
        "Community support",
        "Basic analytics",
      ],
      credits: 100,
      isPopular: false,
    },
    {
      name: "Pro",
      tier: "pro",
      price: 1900,
      description: "Best for professionals",
      features: [
        "1,000 credits per month",
        "Advanced AI text generation",
        "HD quality images",
        "Priority support",
        "Advanced analytics",
        "API access",
        "Custom AI models",
      ],
      credits: 1000,
      isPopular: true,
    },
    {
      name: "Business",
      tier: "business",
      price: 4900,
      description: "For teams and businesses",
      features: [
        "Unlimited credits",
        "All Pro features",
        "Team collaboration",
        "Dedicated support",
        "Custom integrations",
        "SLA guarantee",
        "White-label options",
        "Advanced security",
      ],
      credits: -1,
      isPopular: false,
    },
  ];

  for (const plan of plans) {
    await prisma.pricingPlan.upsert({
      where: { tier: plan.tier },
      update: plan,
      create: plan,
    });
  }

  console.log("✅ Pricing plans seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

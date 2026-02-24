export const PRICING_PLANS = [
  {
    id: "free",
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
    stripePriceId: null,
  },
  {
    id: "pro",
    name: "Pro",
    tier: "pro",
    price: 1900, // $19.00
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
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID,
  },
  {
    id: "business",
    name: "Business",
    tier: "business",
    price: 4900, // $49.00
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
    credits: -1, // Unlimited
    isPopular: false,
    stripePriceId: process.env.STRIPE_BUSINESS_PRICE_ID,
  },
];

export const CREDIT_COSTS_DISPLAY = {
  image: { name: "AI Image", cost: 10, icon: "Image" },
  text: { name: "AI Text", cost: 1, icon: "FileText" },
  code: { name: "AI Code", cost: 2, icon: "Code" },
  chat: { name: "AI Chat", cost: 1, icon: "MessageSquare" },
  voice: { name: "AI Voice", cost: 5, icon: "Volume2" },
  video_script: { name: "Video Script", cost: 3, icon: "Video" },
};

export const AI_TOOLS = [
  {
    id: "image",
    name: "AI Image Generator",
    description: "Create stunning images from text descriptions using DALL-E 3",
    icon: "Image",
    color: "from-purple-500 to-pink-500",
    href: "/dashboard/tools/image",
  },
  {
    id: "text",
    name: "AI Text Writer",
    description: "Generate blog posts, marketing copy, and creative content",
    icon: "FileText",
    color: "from-blue-500 to-cyan-500",
    href: "/dashboard/tools/text",
  },
  {
    id: "code",
    name: "AI Code Assistant",
    description: "Write, debug, and optimize code in any programming language",
    icon: "Code",
    color: "from-green-500 to-emerald-500",
    href: "/dashboard/tools/code",
  },
  {
    id: "chat",
    name: "AI Chat",
    description: "Have intelligent conversations with our AI assistant",
    icon: "MessageSquare",
    color: "from-orange-500 to-amber-500",
    href: "/dashboard/tools/chat",
  },
  {
    id: "voice",
    name: "AI Voice",
    description: "Convert text to natural-sounding speech",
    icon: "Volume2",
    color: "from-red-500 to-rose-500",
    href: "/dashboard/tools/voice",
  },
  {
    id: "video_script",
    name: "Video Script Writer",
    description: "Create engaging scripts for YouTube, TikTok, and more",
    icon: "Video",
    color: "from-indigo-500 to-violet-500",
    href: "/dashboard/tools/video-script",
  },
];

# NeuralForge AI

A powerful AI SaaS platform for content creation. Generate images, text, code, and more with state-of-the-art AI models.

## Features

- 🤖 **AI Image Generator** - Create stunning images with DALL-E 3
- ✍️ **AI Text Writer** - Generate blog posts, marketing copy, and more
- 💻 **AI Code Assistant** - Write and debug code in any language
- 💬 **AI Chat** - Have intelligent conversations
- 🔊 **AI Voice** - Convert text to natural speech
- 🎬 **Video Script Writer** - Create engaging video scripts

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui
- **Database**: PostgreSQL + Prisma
- **Auth**: NextAuth.js
- **Payments**: Stripe
- **AI**: OpenAI GPT-4o & DALL-E 3
- **Cache**: Redis (Upstash)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- OpenAI API key
- Stripe account
- GitHub/Google OAuth apps

### Installation

1. Clone the repository:
```bash
git clone https://github.com/BEKO2210/One.git
cd One/my-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
# Edit .env.local with your credentials
```

4. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

5. Run the development server:
```bash
npm run dev
```

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/neuralforge"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"

# OAuth
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# OpenAI
OPENAI_API_KEY=""

# Stripe
STRIPE_PUBLISHABLE_KEY=""
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
STRIPE_PRO_PRICE_ID=""
STRIPE_BUSINESS_PRICE_ID=""

# Redis
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""
```

## Pricing

| Plan | Price | Credits | Features |
|------|-------|---------|----------|
| Free | $0 | 100/month | Basic features |
| Pro | $19/month | 1,000/month | All features, API access |
| Business | $49/month | Unlimited | Everything + priority support |

## API Usage

API keys can be generated from the dashboard. Include your key in requests:

```bash
curl -X POST https://api.neuralforge.ai/v1/generate/image \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "A beautiful sunset"}'
```

## License

MIT License - see LICENSE file for details.

## Support

For support, email support@neuralforge.ai or join our Discord community.

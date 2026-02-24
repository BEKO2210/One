import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { generateCode, CREDIT_COSTS } from "@/lib/openai";
import { deductCredits } from "@/lib/credits";
import { prisma } from "@/lib/prisma";
import { generateCodeSchema } from "@/lib/validations";
import { checkUserRateLimit } from "@/lib/ratelimit";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Check rate limit
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { subscriptionTier: true },
    });

    const rateLimit = await checkUserRateLimit(
      session.user.id,
      "code",
      user?.subscriptionTier || "free"
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { message: rateLimit.message },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await req.json();
    const result = generateCodeSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Invalid request", errors: result.error.errors },
        { status: 400 }
      );
    }

    // Deduct credits
    const creditResult = await deductCredits(session.user.id, "code");

    if (!creditResult.success) {
      return NextResponse.json(
        { message: creditResult.message },
        { status: 403 }
      );
    }

    // Generate code
    const code = await generateCode(result.data);

    // Save generation to database
    await prisma.generation.create({
      data: {
        userId: session.user.id,
        type: "code",
        prompt: result.data.prompt,
        result: code,
        content: code,
        creditsUsed: CREDIT_COSTS.code,
        status: "completed",
      },
    });

    return NextResponse.json({
      code,
      remainingCredits: creditResult.remainingCredits,
    });
  } catch (error) {
    console.error("Code generation error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to generate code" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { generateChatResponse, CREDIT_COSTS } from "@/lib/openai";
import { deductCredits } from "@/lib/credits";
import { prisma } from "@/lib/prisma";
import { generateChatSchema } from "@/lib/validations";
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
      "chat",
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
    const result = generateChatSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Invalid request", errors: result.error.errors },
        { status: 400 }
      );
    }

    // Deduct credits
    const creditResult = await deductCredits(session.user.id, "chat");

    if (!creditResult.success) {
      return NextResponse.json(
        { message: creditResult.message },
        { status: 403 }
      );
    }

    // Generate chat response
    const text = await generateChatResponse(
      result.data.messages,
      result.data.systemPrompt
    );

    // Save generation to database
    const lastMessage = result.data.messages[result.data.messages.length - 1];
    await prisma.generation.create({
      data: {
        userId: session.user.id,
        type: "chat",
        prompt: lastMessage.content,
        result: text,
        content: text,
        creditsUsed: CREDIT_COSTS.chat,
        status: "completed",
      },
    });

    return NextResponse.json({
      text,
      remainingCredits: creditResult.remainingCredits,
    });
  } catch (error) {
    console.error("Chat generation error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to generate response" },
      { status: 500 }
    );
  }
}

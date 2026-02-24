import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { generateImage, CREDIT_COSTS } from "@/lib/openai";
import { deductCredits } from "@/lib/credits";
import { prisma } from "@/lib/prisma";
import { generateImageSchema } from "@/lib/validations";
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
      "image",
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
    const result = generateImageSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Invalid request", errors: result.error.errors },
        { status: 400 }
      );
    }

    // Deduct credits
    const creditResult = await deductCredits(session.user.id, "image");

    if (!creditResult.success) {
      return NextResponse.json(
        { message: creditResult.message },
        { status: 403 }
      );
    }

    // Generate image
    const imageData = await generateImage(result.data);

    // Save generation to database
    await prisma.generation.create({
      data: {
        userId: session.user.id,
        type: "image",
        prompt: result.data.prompt,
        result: imageData.url,
        imageUrl: imageData.url,
        creditsUsed: CREDIT_COSTS.image,
        status: "completed",
      },
    });

    return NextResponse.json({
      url: imageData.url,
      revisedPrompt: imageData.revised_prompt,
      remainingCredits: creditResult.remainingCredits,
    });
  } catch (error) {
    console.error("Image generation error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to generate image" },
      { status: 500 }
    );
  }
}

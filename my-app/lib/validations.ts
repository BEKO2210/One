import { z } from "zod";

export const generateImageSchema = z.object({
  prompt: z.string().min(1, "Prompt is required").max(1000, "Prompt too long"),
  size: z.enum(["1024x1024", "1792x1024", "1024x1792"]).optional(),
  quality: z.enum(["standard", "hd"]).optional(),
  style: z.enum(["vivid", "natural"]).optional(),
});

export const generateTextSchema = z.object({
  prompt: z.string().min(1, "Prompt is required").max(4000, "Prompt too long"),
  maxTokens: z.number().min(50).max(4000).optional(),
  temperature: z.number().min(0).max(2).optional(),
  systemPrompt: z.string().max(2000).optional(),
});

export const generateCodeSchema = z.object({
  prompt: z.string().min(1, "Prompt is required").max(4000, "Prompt too long"),
  language: z.string().optional(),
  context: z.string().max(2000).optional(),
});

export const generateChatSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant", "system"]),
      content: z.string().min(1),
    })
  ),
  systemPrompt: z.string().optional(),
});

export const generateVoiceSchema = z.object({
  text: z.string().min(1, "Text is required").max(4000, "Text too long"),
  voice: z.enum(["alloy", "echo", "fable", "onyx", "nova", "shimmer"]).optional(),
});

export const generateVideoScriptSchema = z.object({
  topic: z.string().min(1, "Topic is required").max(500, "Topic too long"),
  duration: z.number().min(1).max(30).optional(),
  tone: z.enum(["professional", "casual", "enthusiastic", "educational"]).optional(),
  targetAudience: z.string().max(200).optional(),
});

export const createApiKeySchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name too long"),
});

export type GenerateImageInput = z.infer<typeof generateImageSchema>;
export type GenerateTextInput = z.infer<typeof generateTextSchema>;
export type GenerateCodeInput = z.infer<typeof generateCodeSchema>;
export type GenerateChatInput = z.infer<typeof generateChatSchema>;
export type GenerateVoiceInput = z.infer<typeof generateVoiceSchema>;
export type GenerateVideoScriptInput = z.infer<typeof generateVideoScriptSchema>;
export type CreateApiKeyInput = z.infer<typeof createApiKeySchema>;

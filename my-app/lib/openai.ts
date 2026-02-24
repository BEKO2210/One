import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export type GenerationType = 
  | "image" 
  | "text" 
  | "code" 
  | "chat" 
  | "voice" 
  | "video_script";

export const CREDIT_COSTS: Record<GenerationType, number> = {
  image: 10,
  text: 1,
  code: 2,
  chat: 1,
  voice: 5,
  video_script: 3,
};

export interface GenerateImageOptions {
  prompt: string;
  size?: "1024x1024" | "1792x1024" | "1024x1792";
  quality?: "standard" | "hd";
  style?: "vivid" | "natural";
}

export async function generateImage(options: GenerateImageOptions) {
  const response = await openai.images.generate({
    model: "dall-e-3",
    prompt: options.prompt,
    size: options.size || "1024x1024",
    quality: options.quality || "standard",
    style: options.style || "vivid",
    n: 1,
  });

  return response.data[0];
}

export interface GenerateTextOptions {
  prompt: string;
  maxTokens?: number;
  temperature?: number;
  systemPrompt?: string;
}

export async function generateText(options: GenerateTextOptions) {
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];
  
  if (options.systemPrompt) {
    messages.push({ role: "system", content: options.systemPrompt });
  }
  
  messages.push({ role: "user", content: options.prompt });

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    max_tokens: options.maxTokens || 1000,
    temperature: options.temperature || 0.7,
  });

  return response.choices[0].message.content;
}

export interface GenerateCodeOptions {
  prompt: string;
  language?: string;
  context?: string;
}

export async function generateCode(options: GenerateCodeOptions) {
  const systemPrompt = `You are an expert programmer. Generate clean, well-documented code.${options.language ? ` The code should be in ${options.language}.` : ""}${options.context ? ` Context: ${options.context}` : ""}`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: options.prompt },
    ],
    max_tokens: 2000,
    temperature: 0.3,
  });

  return response.choices[0].message.content;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function generateChatResponse(
  messages: ChatMessage[],
  systemPrompt?: string
) {
  const chatMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [];
  
  if (systemPrompt) {
    chatMessages.push({ role: "system", content: systemPrompt });
  }
  
  chatMessages.push(...messages.map(m => ({
    role: m.role as "user" | "assistant" | "system",
    content: m.content,
  })));

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: chatMessages,
    max_tokens: 1000,
    temperature: 0.7,
  });

  return response.choices[0].message.content;
}

export interface GenerateVoiceOptions {
  text: string;
  voice?: "alloy" | "echo" | "fable" | "onyx" | "nova" | "shimmer";
}

export async function generateVoice(options: GenerateVoiceOptions) {
  const mp3 = await openai.audio.speech.create({
    model: "tts-1",
    voice: options.voice || "alloy",
    input: options.text,
  });

  const buffer = Buffer.from(await mp3.arrayBuffer());
  return buffer;
}

export interface GenerateVideoScriptOptions {
  topic: string;
  duration?: number; // in minutes
  tone?: "professional" | "casual" | "enthusiastic" | "educational";
  targetAudience?: string;
}

export async function generateVideoScript(options: GenerateVideoScriptOptions) {
  const systemPrompt = `You are an expert video script writer. Create engaging, well-structured video scripts.${options.tone ? ` The tone should be ${options.tone}.` : ""}${options.targetAudience ? ` Target audience: ${options.targetAudience}.` : ""}`;

  const prompt = `Write a ${options.duration || 5}-minute video script about: ${options.topic}

Please include:
1. Hook/Opening (0-30 seconds)
2. Main Content (broken into sections)
3. Call to Action (final 30 seconds)
4. Visual suggestions for each section`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt },
    ],
    max_tokens: 2500,
    temperature: 0.8,
  });

  return response.choices[0].message.content;
}

export { openai };

"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Loader2, Copy, FileText, Sparkles, Check } from "lucide-react";
import { generateTextSchema } from "@/lib/validations";
import ReactMarkdown from "react-markdown";

interface TextGeneratorProps {
  credits: number;
  tier: string;
  subscriptionStatus: string;
}

export function TextGenerator({ credits, tier, subscriptionStatus }: TextGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [maxTokens, setMaxTokens] = useState(1000);
  const [temperature, setTemperature] = useState([0.7]);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isUnlimited = tier === "business" && subscriptionStatus === "active";
  const hasCredits = isUnlimited || credits >= 1;

  const handleGenerate = async () => {
    try {
      const result = generateTextSchema.safeParse({
        prompt,
        maxTokens,
        temperature: temperature[0],
        systemPrompt: systemPrompt || undefined,
      });

      if (!result.success) {
        toast.error("Please enter a valid prompt");
        return;
      }

      setIsLoading(true);

      const response = await fetch("/api/generate/text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate text");
      }

      const data = await response.json();
      setGeneratedText(data.text);
      toast.success("Text generated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedText) return;
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt">What would you like to write?</Label>
            <Textarea
              id="prompt"
              placeholder="e.g., Write a blog post about the benefits of AI in healthcare..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="system">System Prompt (Optional)</Label>
            <Input
              id="system"
              placeholder="e.g., You are a professional copywriter..."
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Max Tokens: {maxTokens}</Label>
            </div>
            <Slider
              value={[maxTokens]}
              onValueChange={(v) => setMaxTokens(v[0])}
              min={50}
              max={4000}
              step={50}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Creativity: {temperature[0].toFixed(1)}</Label>
            </div>
            <Slider
              value={temperature}
              onValueChange={setTemperature}
              min={0}
              max={2}
              step={0.1}
            />
            <p className="text-xs text-muted-foreground">
              Lower = more focused, Higher = more creative
            </p>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!prompt || isLoading || !hasCredits}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Text (1 credit)
              </>
            )}
          </Button>

          {!hasCredits && !isUnlimited && (
            <p className="text-sm text-red-500 text-center">
              Insufficient credits. Please upgrade your plan.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          {generatedText ? (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{generatedText}</ReactMarkdown>
              </div>
            </div>
          ) : (
            <div className="h-[400px] rounded-lg bg-muted flex flex-col items-center justify-center text-muted-foreground">
              <FileText className="w-16 h-16 mb-4 opacity-50" />
              <p>Your generated text will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Loader2, Copy, Code, Sparkles, Check, Download } from "lucide-react";
import { generateCodeSchema } from "@/lib/validations";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeGeneratorProps {
  credits: number;
  tier: string;
  subscriptionStatus: string;
}

export function CodeGenerator({ credits, tier, subscriptionStatus }: CodeGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("");
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isUnlimited = tier === "business" && subscriptionStatus === "active";
  const hasCredits = isUnlimited || credits >= 2;

  const handleGenerate = async () => {
    try {
      const result = generateCodeSchema.safeParse({
        prompt,
        language,
        context,
      });

      if (!result.success) {
        toast.error("Please enter a valid prompt");
        return;
      }

      setIsLoading(true);

      const response = await fetch("/api/generate/code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate code");
      }

      const data = await response.json();
      setGeneratedCode(data.code);
      toast.success("Code generated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedCode) return;
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    if (!generatedCode) return;
    const blob = new Blob([generatedCode], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-${Date.now()}.${language || "txt"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const detectLanguage = (code: string): string => {
    if (code.includes("import React") || code.includes("export default")) return "tsx";
    if (code.includes("function") || code.includes("const") || code.includes("let")) return "javascript";
    if (code.includes("def ")) return "python";
    if (code.includes("public class") || code.includes("private")) return "java";
    if (code.includes("<?php")) return "php";
    if (code.includes("SELECT") || code.includes("INSERT")) return "sql";
    return language || "text";
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt">What code do you need?</Label>
            <Textarea
              id="prompt"
              placeholder="e.g., Create a React component for a login form with email and password validation..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="language">Programming Language (Optional)</Label>
            <Input
              id="language"
              placeholder="e.g., TypeScript, Python, Java..."
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="context">Context (Optional)</Label>
            <Textarea
              id="context"
              placeholder="Additional context about your project or requirements..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!prompt || isLoading || !hasCredits}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Code (2 credits)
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
          {generatedCode ? (
            <div className="space-y-4">
              <div className="flex justify-end gap-2">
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
                <Button variant="outline" size="sm" onClick={handleDownload}>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
              <div className="rounded-lg overflow-hidden">
                <SyntaxHighlighter
                  language={detectLanguage(generatedCode)}
                  style={vscDarkPlus}
                  customStyle={{
                    margin: 0,
                    borderRadius: "0.5rem",
                    maxHeight: "500px",
                  }}
                >
                  {generatedCode}
                </SyntaxHighlighter>
              </div>
            </div>
          ) : (
            <div className="h-[400px] rounded-lg bg-muted flex flex-col items-center justify-center text-muted-foreground">
              <Code className="w-16 h-16 mb-4 opacity-50" />
              <p>Your generated code will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

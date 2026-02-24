"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Loader2, Copy, Video, Sparkles, Check, Download } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface VideoScriptGeneratorProps {
  credits: number;
  tier: string;
  subscriptionStatus: string;
}

export function VideoScriptGenerator({
  credits,
  tier,
  subscriptionStatus,
}: VideoScriptGeneratorProps) {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState([5]);
  const [tone, setTone] = useState<"professional" | "casual" | "enthusiastic" | "educational">("professional");
  const [targetAudience, setTargetAudience] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isUnlimited = tier === "business" && subscriptionStatus === "active";
  const hasCredits = isUnlimited || credits >= 3;

  const handleGenerate = async () => {
    try {
      setIsLoading(true);

      const response = await fetch("/api/generate/video-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          duration: duration[0],
          tone,
          targetAudience: targetAudience || undefined,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate script");
      }

      const data = await response.json();
      setGeneratedScript(data.script);
      toast.success("Script generated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedScript) return;
    navigator.clipboard.writeText(generatedScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    if (!generatedScript) return;
    const blob = new Blob([generatedScript], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `script-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="topic">Video Topic</Label>
            <Input
              id="topic"
              placeholder="e.g., How to start a successful YouTube channel..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Duration: {duration[0]} minutes</Label>
            </div>
            <Slider
              value={duration}
              onValueChange={setDuration}
              min={1}
              max={30}
              step={1}
            />
          </div>

          <div className="space-y-2">
            <Label>Tone</Label>
            <Select value={tone} onValueChange={(v: any) => setTone(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                <SelectItem value="educational">Educational</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="audience">Target Audience (Optional)</Label>
            <Input
              id="audience"
              placeholder="e.g., Beginners, professionals, teenagers..."
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!topic || isLoading || !hasCredits}
            className="w-full bg-gradient-to-r from-indigo-500 to-violet-500"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Script (3 credits)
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
          {generatedScript ? (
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
              <div className="prose prose-sm dark:prose-invert max-w-none max-h-[500px] overflow-y-auto">
                <ReactMarkdown>{generatedScript}</ReactMarkdown>
              </div>
            </div>
          ) : (
            <div className="h-[400px] rounded-lg bg-muted flex flex-col items-center justify-center text-muted-foreground">
              <Video className="w-16 h-16 mb-4 opacity-50" />
              <p>Your generated script will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

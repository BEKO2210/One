"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, Play, Pause, Volume2, Download, Sparkles } from "lucide-react";

const voices = [
  { id: "alloy", name: "Alloy", description: "Neutral, balanced" },
  { id: "echo", name: "Echo", description: "Male, mature" },
  { id: "fable", name: "Fable", description: "British, refined" },
  { id: "onyx", name: "Onyx", description: "Male, deep" },
  { id: "nova", name: "Nova", description: "Female, warm" },
  { id: "shimmer", name: "Shimmer", description: "Female, bright" },
];

interface VoiceGeneratorProps {
  credits: number;
  tier: string;
  subscriptionStatus: string;
}

export function VoiceGenerator({ credits, tier, subscriptionStatus }: VoiceGeneratorProps) {
  const [text, setText] = useState("");
  const [voice, setVoice] = useState<"alloy" | "echo" | "fable" | "onyx" | "nova" | "shimmer">("alloy");
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const isUnlimited = tier === "business" && subscriptionStatus === "active";
  const hasCredits = isUnlimited || credits >= 5;

  const handleGenerate = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text");
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch("/api/generate/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate voice");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      toast.success("Voice generated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!audioUrl) return;
    const a = document.createElement("a");
    a.href = audioUrl;
    a.download = `neuralforge-voice-${Date.now()}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="text">Text to convert</Label>
            <Textarea
              id="text"
              placeholder="Enter the text you want to convert to speech..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              className="resize-none"
              maxLength={4000}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{isUnlimited ? "Unlimited" : "Cost: 5 credits"}</span>
              <span>{text.length} / 4000</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Voice</Label>
            <Select value={voice} onValueChange={(v: any) => setVoice(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {voices.map((v) => (
                  <SelectItem key={v.id} value={v.id}>
                    <div>
                      <div className="font-medium">{v.name}</div>
                      <div className="text-xs text-muted-foreground">{v.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!text.trim() || isLoading || !hasCredits}
            className="w-full bg-gradient-to-r from-red-500 to-rose-500"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Voice (5 credits)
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
          {audioUrl ? (
            <div className="space-y-6">
              <div className="flex items-center justify-center h-48 rounded-lg bg-gradient-to-br from-red-500/10 to-rose-500/10">
                <Volume2 className="w-24 h-24 text-red-500/50" />
              </div>
              
              <audio
                src={audioUrl}
                controls
                className="w-full"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              
              <Button onClick={handleDownload} variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download MP3
              </Button>
            </div>
          ) : (
            <div className="h-[300px] rounded-lg bg-muted flex flex-col items-center justify-center text-muted-foreground">
              <Volume2 className="w-16 h-16 mb-4 opacity-50" />
              <p>Your generated audio will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

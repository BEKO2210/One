"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";
import { Image, FileText, Code, MessageSquare, Volume2, Video, Clock } from "lucide-react";

const typeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  image: Image,
  text: FileText,
  code: Code,
  chat: MessageSquare,
  voice: Volume2,
  video_script: Video,
};

const typeLabels: Record<string, string> = {
  image: "Image",
  text: "Text",
  code: "Code",
  chat: "Chat",
  voice: "Voice",
  video_script: "Video Script",
};

const statusColors: Record<string, string> = {
  completed: "bg-green-500",
  pending: "bg-yellow-500",
  failed: "bg-red-500",
};

interface Generation {
  id: string;
  type: string;
  prompt: string;
  status: string;
  createdAt: Date;
  creditsUsed: number;
}

interface RecentActivityProps {
  generations: Generation[];
}

export function RecentActivity({ generations }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {generations.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No activity yet. Start creating with our AI tools!</p>
          </div>
        ) : (
          <ScrollArea className="h-[300px]">
            <div className="space-y-4">
              {generations.map((generation) => {
                const Icon = typeIcons[generation.type] || FileText;
                return (
                  <div
                    key={generation.id}
                    className="flex items-start gap-4 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{typeLabels[generation.type] || generation.type}</span>
                        <Badge variant="secondary" className="text-xs">
                          {generation.creditsUsed} credits
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {generation.prompt}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full ${statusColors[generation.status] || "bg-gray-500"}`} />
                        <span className="text-xs text-muted-foreground capitalize">{generation.status}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(generation.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Image, FileText, Code, MessageSquare, Volume2, Video, ArrowRight } from "lucide-react";

const quickActions = [
  {
    title: "Generate Image",
    description: "Create stunning AI images",
    icon: Image,
    href: "/dashboard/tools/image",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Write Text",
    description: "Generate blog posts & copy",
    icon: FileText,
    href: "/dashboard/tools/text",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Generate Code",
    description: "Write code with AI assistance",
    icon: Code,
    href: "/dashboard/tools/code",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "AI Chat",
    description: "Have a conversation with AI",
    icon: MessageSquare,
    href: "/dashboard/tools/chat",
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Text to Speech",
    description: "Convert text to voice",
    icon: Volume2,
    href: "/dashboard/tools/voice",
    color: "from-red-500 to-rose-500",
  },
  {
    title: "Video Script",
    description: "Create engaging scripts",
    icon: Video,
    href: "/dashboard/tools/video-script",
    color: "from-indigo-500 to-violet-500",
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.title} href={action.href}>
                <Button
                  variant="outline"
                  className="w-full h-auto py-4 justify-start gap-3 hover:border-primary/50"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">{action.title}</div>
                    <div className="text-xs text-muted-foreground">{action.description}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground" />
                </Button>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

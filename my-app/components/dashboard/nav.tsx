"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Image,
  FileText,
  Code,
  MessageSquare,
  Volume2,
  Video,
  CreditCard,
  Settings,
  Key,
  BarChart3,
} from "lucide-react";

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Tools",
    href: "/dashboard/tools",
    icon: null,
    children: [
      {
        title: "Image Generator",
        href: "/dashboard/tools/image",
        icon: Image,
      },
      {
        title: "Text Writer",
        href: "/dashboard/tools/text",
        icon: FileText,
      },
      {
        title: "Code Assistant",
        href: "/dashboard/tools/code",
        icon: Code,
      },
      {
        title: "AI Chat",
        href: "/dashboard/tools/chat",
        icon: MessageSquare,
      },
      {
        title: "Voice Generator",
        href: "/dashboard/tools/voice",
        icon: Volume2,
      },
      {
        title: "Video Script",
        href: "/dashboard/tools/video-script",
        icon: Video,
      },
    ],
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    title: "Billing",
    href: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    title: "API Keys",
    href: "/dashboard/api-keys",
    icon: Key,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-4">
      {navItems.map((item) => {
        if (item.children) {
          return (
            <div key={item.title} className="py-2">
              <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                {item.title}
              </p>
              <div className="space-y-1">
                {item.children.map((child) => {
                  const Icon = child.icon;
                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        pathname === child.href
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                      {child.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        }

        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

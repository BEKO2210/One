import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NeuralForge AI - AI Content Creation Platform",
  description: "Create stunning images, text, code, and more with AI. The all-in-one AI content creation platform.",
  keywords: ["AI", "image generation", "text generation", "code assistant", "content creation"],
  authors: [{ name: "NeuralForge" }],
  openGraph: {
    title: "NeuralForge AI - AI Content Creation Platform",
    description: "Create stunning images, text, code, and more with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <TooltipProvider>
            {children}
            <Toaster position="top-center" />
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}

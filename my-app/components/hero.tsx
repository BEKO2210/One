"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-background to-pink-500/10" />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-pink-500/5 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Powered by GPT-4o & DALL-E 3</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            Create Content with{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI Power
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Generate stunning images, compelling text, production-ready code, and more. 
            All in one powerful platform.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link href="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8">
                Start Creating Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#pricing">
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span>100 Free Credits</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Cancel Anytime</span>
            </div>
          </motion.div>

          {/* Preview Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 relative"
          >
            <div className="relative rounded-xl overflow-hidden border bg-card shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <div className="bg-muted p-4 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Mock UI elements */}
                  <div className="space-y-4">
                    <div className="bg-card p-4 rounded-lg border">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded bg-gradient-to-br from-purple-500 to-pink-500" />
                        <div className="h-4 w-24 bg-muted-foreground/20 rounded" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 w-full bg-muted-foreground/10 rounded" />
                        <div className="h-3 w-3/4 bg-muted-foreground/10 rounded" />
                      </div>
                    </div>
                    <div className="bg-card p-4 rounded-lg border">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-cyan-500" />
                        <div className="h-4 w-24 bg-muted-foreground/20 rounded" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 w-full bg-muted-foreground/10 rounded" />
                        <div className="h-3 w-2/3 bg-muted-foreground/10 rounded" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:col-span-2 bg-card p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-4 w-32 bg-muted-foreground/20 rounded" />
                      <div className="h-8 w-24 bg-primary/20 rounded" />
                    </div>
                    <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-full bg-muted-foreground/10 rounded" />
                      <div className="h-3 w-5/6 bg-muted-foreground/10 rounded" />
                      <div className="h-3 w-4/6 bg-muted-foreground/10 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

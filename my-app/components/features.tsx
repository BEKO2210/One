"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Clock, Globe, BarChart3, Headphones } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate content in seconds with our optimized AI infrastructure. No waiting, no queues.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Your data is encrypted at rest and in transit. SOC 2 compliant with 99.9% uptime SLA.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Our AI models are always online, ready to help you create content whenever inspiration strikes.",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description: "Generate content in 50+ languages. Perfect for global teams and international markets.",
  },
  {
    icon: BarChart3,
    title: "Usage Analytics",
    description: "Track your credit usage, generation history, and performance metrics in real-time.",
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "Get help when you need it. Pro and Business plans include priority email and chat support.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4"
          >
            Why Choose{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              NeuralForge
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Everything you need to create amazing content with AI, all in one platform.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-card rounded-xl border hover:border-primary/50 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { 
  Brain, 
  MessageSquare, 
  Phone, 
  Mail, 
  Clock, 
  Zap, 
  Shield, 
  BarChart3, 
  Users,
  CheckCircle2,
  Smartphone,
  Globe,
  Bot
} from "lucide-react";

const mainFeatures = [
  {
    icon: Phone,
    title: "Voice AI Calls",
    description: "Answer phone calls with a human-like AI voice that remembers every conversation. Your customers won't know they're talking to AI.",
    color: "blue",
    benefits: [
      "Natural-sounding voice synthesis",
      "Real-time call transcription",
      "Call routing & forwarding",
      "Voicemail handling",
    ],
  },
  {
    icon: Brain,
    title: "Unified Memory",
    description: "AI remembers every conversation across all channels. A customer can email on Monday, call on Tuesday, and the AI remembers everything.",
    color: "orange",
    benefits: [
      "Cross-channel context retention",
      "Customer preference tracking",
      "Automatic conversation linking",
      "1536-dimension vector memory",
    ],
  },
  {
    icon: MessageSquare,
    title: "7-Channel Support",
    description: "Connect with customers wherever they are. WhatsApp, Email, Phone, SMS, Telegram, Instagram, and Web Chat—all in one platform.",
    color: "green",
    benefits: [
      "WhatsApp Business API",
      "Email thread management",
      "SMS & Telegram integration",
      "Instagram DM automation",
    ],
  },
];

const additionalFeatures = [
  {
    icon: Zap,
    title: "Instant Response",
    description: "Sub-2-second response time on all channels. AI never sleeps and handles unlimited concurrent conversations.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "HIPAA, GDPR, and SOC 2 compliant. End-to-end encryption for all customer conversations.",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Real-time insights into customer satisfaction, response times, and conversation trends across all channels.",
  },
  {
    icon: Users,
    title: "Human Handoff",
    description: "Seamless escalation to human agents when needed. Full context transfer so no information is lost.",
  },
  {
    icon: Clock,
    title: "Always Available",
    description: "24/7 availability with 99.9% uptime SLA. Your customers get help whenever they need it.",
  },
  {
    icon: Bot,
    title: "Custom Training",
    description: "Train the AI on your business knowledge base, products, and brand voice for personalized responses.",
  },
];

const getColorClasses = (color: string) => {
  const colors: Record<string, { bg: string; icon: string; border: string }> = {
    blue: { bg: "bg-blue-50", icon: "text-blue-600", border: "border-blue-200" },
    orange: { bg: "bg-orange-50", icon: "text-orange-600", border: "border-orange-200" },
    green: { bg: "bg-green-50", icon: "text-green-600", border: "border-green-200" },
    purple: { bg: "bg-purple-50", icon: "text-purple-600", border: "border-purple-200" },
  };
  return colors[color] || colors.blue;
};

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Everything You Need
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            One Platform,{" "}
            <span className="gradient-text">Infinite Possibilities</span>
          </h2>
          <p className="text-lg text-slate-600">
            Voice AI, unified memory, and omnichannel support—all working together 
            to deliver exceptional customer experiences.
          </p>
        </motion.div>

        {/* Main Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card group hover:shadow-xl transition-all duration-300"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${colors.bg} ${colors.border} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 ${colors.icon}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-3">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 ${colors.icon} flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-slate-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Channel Icons Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 mb-20 py-8 px-6 bg-white rounded-2xl border border-slate-200 shadow-sm"
        >
          <span className="text-sm font-medium text-slate-500">Works with:</span>
          {[
            { icon: Phone, label: "Phone" },
            { icon: MessageSquare, label: "WhatsApp" },
            { icon: Mail, label: "Email" },
            { icon: Smartphone, label: "SMS" },
            { icon: Globe, label: "Web Chat" },
            { icon: Bot, label: "Telegram" },
          ].map((channel, index) => (
            <motion.div
              key={channel.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-2 text-slate-600"
            >
              <channel.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{channel.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            And Much More
          </h3>
          <p className="text-slate-600">
            Powerful features built for businesses that take customer service seriously
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="card p-6 group hover:border-blue-300 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
                <feature.icon className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{feature.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

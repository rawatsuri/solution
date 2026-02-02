"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  Check,
  Zap,
  Building2,
  Crown,
  ArrowRight,
  HelpCircle,
  Shield,
  Clock,
  Sparkles,
  Phone,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: "$99",
    period: "/month",
    description: "Perfect for small businesses getting started with AI",
    color: "#2563eb",
    features: [
      "1 communication channel",
      "1,000 conversations/month",
      "Basic memory (30 days)",
      "Email support",
      "Standard response time",
      "Basic analytics",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Growth",
    icon: Building2,
    price: "$249",
    period: "/month",
    description: "For growing businesses ready to scale",
    color: "#f97316",
    features: [
      "4 communication channels",
      "5,000 conversations/month",
      "Unlimited memory",
      "Priority support (24h response)",
      "Custom AI personality",
      "Advanced analytics",
      "API access",
      "Webhook integrations",
    ],
    cta: "Most Popular",
    highlighted: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "$499",
    period: "/month",
    description: "Full power for large organizations",
    color: "#10b981",
    features: [
      "All 7 communication channels",
      "Unlimited conversations",
      "Unlimited memory + custom training",
      "Dedicated success manager",
      "Custom AI model training",
      "SLA guarantee (99.9% uptime)",
      "White-label customization",
      "On-premise deployment option",
      "HIPAA/SOC2 compliance",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const faqs = [
  {
    question: "What's included in 'conversations'?",
    answer:
      "A conversation includes any interaction between your customer and the AI - whether it's a single message exchange or a 20-minute phone call. Each unique session counts as one conversation.",
  },
  {
    question: "Can I upgrade or downgrade anytime?",
    answer:
      "Yes! You can change your plan at any time. Upgrades take effect immediately, and downgrades take effect at the start of your next billing cycle.",
  },
  {
    question: "What channels are available?",
    answer:
      "We support Voice Calls, WhatsApp, Email, Phone, SMS, Website Chat, Telegram, and Instagram. Starter includes 1 channel, Growth includes 4, and Enterprise includes all 7.",
  },
  {
    question: "How does the memory system work?",
    answer:
      "Our AI uses vector embeddings to store and search every conversation. Starter retains 30 days, while Growth and Enterprise offer unlimited memory - meaning the AI remembers customers forever.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! All plans include a 14-day free trial with full features. No credit card required to start.",
  },
];

const trustBadges = [
  { icon: Shield, label: "GDPR Compliant" },
  { icon: Clock, label: "99.9% Uptime SLA" },
  { icon: Sparkles, label: "SOC 2 Certified" },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6"
            >
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-slate-700 text-sm font-medium">Simple Pricing</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Invest in{" "}
              <span className="gradient-text">Unified Intelligence</span>
            </h1>

            <p className="text-lg text-slate-600">
              Transparent pricing with no hidden fees. Start free, scale as you
              grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-10 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative ${plan.highlighted ? "md:-mt-4 md:mb-4" : ""}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div
                  className={`card p-8 h-full flex flex-col ${
                    plan.highlighted
                      ? "border-orange-300 shadow-xl"
                      : ""
                  }`}
                  style={{
                    borderTop: `4px solid ${plan.color}`,
                  }}
                >
                  {/* Plan Header */}
                  <div className="mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{
                        background: `${plan.color}15`,
                      }}
                    >
                      <plan.icon
                        className="w-6 h-6"
                        style={{ color: plan.color }}
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-slate-500 text-sm">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-bold text-slate-900">
                        {plan.price}
                      </span>
                      <span className="text-slate-500">{plan.period}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-slate-700"
                      >
                        <Check
                          className="w-5 h-5 flex-shrink-0 mt-0.5"
                          style={{ color: plan.color }}
                        />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.a
                    href="/early-access"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 px-6 rounded-xl font-semibold text-center transition-all duration-300 flex items-center justify-center gap-2 group ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg hover:shadow-xl"
                        : "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 relative bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <div className="grid grid-cols-3 gap-8 text-center">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex flex-col items-center">
                  <badge.icon className="w-8 h-8 text-blue-600 mb-3" />
                  <span className="text-slate-700 text-sm font-medium">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 relative bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-orange-50/50" />

            <div className="relative z-10 text-center">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Cost Savings Calculator
              </h2>
              <p className="text-slate-600 mb-8">
                Solution AI typically saves businesses 70% on customer support
                costs
              </p>

              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="p-6 bg-slate-50 rounded-xl">
                  <div className="text-3xl font-bold text-slate-900 mb-2">
                    $4,500
                  </div>
                  <div className="text-slate-500 text-sm">
                    Average monthly cost of 1 human agent
                  </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-xl">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    $249
                  </div>
                  <div className="text-slate-500 text-sm">
                    Solution AI Growth Plan
                  </div>
                </div>
                <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    94%
                  </div>
                  <div className="text-slate-500 text-sm">Cost Reduction</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div
                  className={`card overflow-hidden transition-all duration-300 ${
                    openFaq === index ? "border-blue-300 shadow-md" : ""
                  }`}
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className="w-full p-6 flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HelpCircle className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? "auto" : 0,
                      opacity: openFaq === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600">{faq.answer}</div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-orange-50/50" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Start Your Free Trial
              </h2>
              <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                14 days free. No credit card required. Cancel anytime.
              </p>
              <motion.a
                href="/early-access"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary inline-flex items-center gap-2 text-lg group"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

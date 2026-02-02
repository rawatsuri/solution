"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  Check,
  Sparkles,
  Zap,
  Shield,
  Clock,
  Users,
  Brain,
  Mail,
  Building2,
  ArrowRight,
  Loader2,
  Phone,
  Headphones,
  MessageSquare,
} from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "White-label AI Agent",
    description: "Your own branded AI that customers think is part of your team",
  },
  {
    icon: Phone,
    title: "Voice AI Included",
    description: "Handle phone calls with human-like AI voice technology",
  },
  {
    icon: MessageSquare,
    title: "All 7 Channels",
    description: "Voice, Chat, Email, SMS, WhatsApp, Telegram, Instagram",
  },
  {
    icon: Users,
    title: "Unified Memory",
    description: "AI remembers every conversation across every touchpoint",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "HIPAA, GDPR, and SOC 2 compliant infrastructure",
  },
  {
    icon: Clock,
    title: "Priority Onboarding",
    description: "Dedicated success manager for early access members",
  },
];

const industries = [
  "Medical Clinic",
  "Real Estate",
  "Restaurant",
  "Salon/Spa",
  "Law Firm",
  "Tutoring Center",
  "E-commerce",
  "Other",
];

export default function EarlyAccessPage() {
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    industry: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-200 mb-6"
              >
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span className="text-slate-700 text-sm font-medium">Limited Spots</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Be Among the{" "}
                <span className="gradient-text">First</span>
              </h1>

              <p className="text-lg text-slate-600 mb-8">
                Join forward-thinking businesses already transforming their
                customer experience with AI voice agents and unified memory.
              </p>

              {/* Benefits List */}
              <div className="space-y-4">
                {benefits.slice(0, 3).map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-semibold mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-slate-500 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="card p-8 md:p-10 relative overflow-hidden">
                <div className="relative z-10">
                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">
                          Request Early Access
                        </h2>
                        <p className="text-slate-500 mb-8">
                          No credit card required. Cancel anytime.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div>
                            <label className="block text-slate-700 text-sm font-medium mb-2">
                              Business Name
                            </label>
                            <div className="relative">
                              <Building2 className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                              <input
                                type="text"
                                required
                                value={formData.businessName}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    businessName: e.target.value,
                                  })
                                }
                                placeholder="Your business name"
                                className="input pl-12"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-slate-700 text-sm font-medium mb-2">
                              Email Address
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                              <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    email: e.target.value,
                                  })
                                }
                                placeholder="you@business.com"
                                className="input pl-12"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-slate-700 text-sm font-medium mb-2">
                              Industry
                            </label>
                            <select
                              required
                              value={formData.industry}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  industry: e.target.value,
                                })
                              }
                              className="input appearance-none cursor-pointer"
                              style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "right 1rem center",
                                backgroundSize: "1.5rem",
                              }}
                            >
                              <option value="" disabled>
                                Select your industry
                              </option>
                              {industries.map((industry) => (
                                <option
                                  key={industry}
                                  value={industry}
                                >
                                  {industry}
                                </option>
                              ))}
                            </select>
                          </div>

                          <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full btn-primary flex items-center justify-center gap-2 text-lg disabled:opacity-70"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Submitting...
                              </>
                            ) : (
                              <>
                                Join Waitlist
                                <ArrowRight className="w-5 h-5" />
                              </>
                            )}
                          </motion.button>
                        </form>

                        <p className="text-slate-400 text-sm text-center mt-6">
                          By joining, you agree to our Terms and Privacy Policy
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 15,
                          }}
                          className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-6"
                        >
                          <Check className="w-10 h-10 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">
                          You&apos;re on the List!
                        </h3>
                        <p className="text-slate-600 mb-6">
                          We&apos;ll contact you at {formData.email} when spots open
                          up. Welcome to the future of customer service!
                        </p>
                        <div className="card p-4 inline-block bg-blue-50 border-blue-200">
                          <p className="text-slate-600 text-sm">
                            Position: #{Math.floor(Math.random() * 100) + 1} on
                            the waitlist
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Benefits Grid */}
      <section className="py-20 relative bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              What You Get
            </h2>
            <p className="text-slate-600">
              Everything you need to deploy an AI agent that truly understands
              your customers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="card p-6 h-full group hover:border-blue-300 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <benefit.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Feature Highlight */}
      <section className="py-20 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-orange-50/50" />
            
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6">
                  <Headphones className="w-4 h-4 text-blue-600" />
                  <span className="text-slate-700 text-sm font-medium">New Feature</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                  AI Voice That Sounds Human
                </h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Our voice AI technology handles phone calls with natural-sounding speech, 
                  real-time understanding, and the same unified memory across all channels. 
                  Your customers won&apos;t know they&apos;re talking to AI.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700">Natural voice synthesis</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700">Real-time call transcription</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700">Call routing & forwarding</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700">Voicemail handling</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="card p-6 bg-white">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Incoming Call</div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        AI Voice Agent Active
                      </div>
                    </div>
                  </div>
                  
                  {/* Voice Wave Animation */}
                  <div className="bg-slate-50 rounded-xl p-6 mb-4">
                    <div className="flex items-center justify-center gap-[3px] h-12">
                      {[...Array(7)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 rounded-full bg-gradient-to-t from-blue-500 to-blue-600"
                          animate={{
                            height: ["20%", `${60 + i * 10}%`, "20%"],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.1,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-center text-sm text-slate-500">
                    Listening and processing customer voice input...
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 relative bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-8 text-center"
          >
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  14 Days
                </div>
                <div className="text-slate-500">Free Trial</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  24h
                </div>
                <div className="text-slate-500">Setup Time</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  100%
                </div>
                <div className="text-slate-500">Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

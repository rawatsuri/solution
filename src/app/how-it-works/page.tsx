"use client";

import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  MessageSquare,
  UserCircle,
  Search,
  Layers,
  Sparkles,
  Send,
  ArrowRight,
  Database,
  BrainCircuit,
  Phone,
  Mic,
} from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Message Arrives",
    description:
      "Customer reaches out via any channel - Phone call, WhatsApp, Email, SMS, Chat, Telegram, or Instagram",
    color: "#2563eb",
    delay: 0,
  },
  {
    icon: UserCircle,
    title: "Identify Customer",
    description:
      "System instantly recognizes the customer by phone number, email, or previous interaction history",
    color: "#f97316",
    delay: 0.2,
  },
  {
    icon: Search,
    title: "Search Memory",
    description:
      "AI searches through 1536-dimensional vector embeddings to find all relevant past conversations",
    color: "#10b981",
    delay: 0.4,
  },
  {
    icon: Layers,
    title: "Build Context",
    description:
      "Relevant memories are assembled: preferences, past issues, recent conversations across all channels",
    color: "#6366f1",
    delay: 0.6,
  },
  {
    icon: Sparkles,
    title: "Generate Response",
    description:
      "AI processes the query with full context and generates a personalized, relevant response",
    color: "#0ea5e9",
    delay: 0.8,
  },
  {
    icon: Send,
    title: "Deliver & Save",
    description:
      "Response is sent back through the same channel, and the interaction is saved to memory for next time",
    color: "#f59e0b",
    delay: 1,
  },
];

const features = [
  {
    icon: Database,
    title: "Vector Embeddings",
    description:
      "Every message is converted to a 1536-dimensional vector, enabling semantic similarity search. 'My order is late' and 'Shipment delayed' are understood as the same intent.",
  },
  {
    icon: BrainCircuit,
    title: "Cross-Channel Memory",
    description:
      "A customer's email inquiry on Monday is remembered during their phone call on Wednesday. True omnichannel intelligence with zero context loss.",
  },
];

export default function HowItWorksPage() {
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
              <BrainCircuit className="w-4 h-4 text-blue-600" />
              <span className="text-slate-700 text-sm font-medium">The Magic Behind</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              How It{" "}
              <span className="gradient-text">Actually Works</span>
            </h1>

            <p className="text-lg text-slate-600">
              From incoming message to intelligent response: the 6-step process
              that makes unified memory possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-20 relative bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-orange-500 to-blue-600 opacity-30 hidden md:block" />

            {/* Steps */}
            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: step.delay }}
                  className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ${
                      index % 2 === 0 ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div
                      className="card p-6 inline-block"
                      style={{ borderLeft: `3px solid ${step.color}` }}
                    >
                      <div
                        className="text-sm font-semibold mb-2"
                        style={{ color: step.color }}
                      >
                        Step {index + 1}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-600">{step.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <motion.div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white shadow-lg border-2"
                      style={{
                        borderColor: step.color,
                      }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <step.icon
                        className="w-8 h-8"
                        style={{ color: step.color }}
                      />
                    </motion.div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Features */}
      <section className="py-20 relative bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              The Technology
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              What makes our unified memory system different from every other AI
              chatbot on the market.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="card p-8 h-full">
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Call Demo Section */}
      <section className="py-20 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Voice AI in Action
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              See how our AI handles phone calls just like a human agent would
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="card p-8">
              {/* Voice Header */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Incoming Voice Call</h3>
                  <p className="text-slate-500">Customer: +1 (555) 123-4567</p>
                </div>
                <div className="ml-auto">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-600 text-sm font-medium">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Active
                  </span>
                </div>
              </div>

              {/* Conversation Flow */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-slate-600">AI</span>
                  </div>
                  <div className="bg-blue-50 rounded-2xl rounded-tl-sm px-5 py-4 flex-1">
                    <p className="text-slate-700">"Hello! Thank you for calling. This is Solution AI. How can I help you today?"</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-slate-700">C</span>
                  </div>
                  <div className="bg-slate-100 rounded-2xl rounded-tr-sm px-5 py-4 flex-1">
                    <p className="text-slate-700">"Hi, I called yesterday about my order #12345..."</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-4">
                  <div className="h-px bg-slate-200 flex-1" />
                  <span className="text-xs text-slate-400">AI searches memory...</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-slate-600">AI</span>
                  </div>
                  <div className="bg-blue-50 rounded-2xl rounded-tl-sm px-5 py-4 flex-1">
                    <p className="text-slate-700">"Yes, I remember! You asked about shipping to Mumbai. Good news—your order was packed this morning and will ship out today via express delivery. You should receive it within 2-3 days."</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-slate-700">C</span>
                  </div>
                  <div className="bg-slate-100 rounded-2xl rounded-tr-sm px-5 py-4 flex-1">
                    <p className="text-slate-700">"That's amazing! Thank you so much for remembering."</p>
                  </div>
                </div>
              </div>

              {/* Memory Context */}
              <div className="mt-8 p-4 bg-orange-50 rounded-xl border border-orange-100">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-semibold text-orange-700">Memory Context Used</span>
                </div>
                <ul className="text-sm text-orange-700 space-y-1 ml-6">
                  <li>Previous call: Yesterday 4:30 PM (Order #12345 inquiry)</li>
                  <li>Customer location: Mumbai, India</li>
                  <li>Shipping preference: Express delivery</li>
                  <li>Order status: Packed, ready for shipment</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-orange-50/50" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Ready to Experience It?
              </h2>
              <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                Join the waitlist to be among the first to deploy an AI agent
                that truly remembers every customer interaction.
              </p>
              <motion.a
                href="/early-access"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary inline-flex items-center gap-2 text-lg group"
              >
                Get Early Access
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

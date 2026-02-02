"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Phone, Mail, MessageSquare, Clock, User, Bot, Sparkles } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "customer" | "ai";
  channel: string;
  timestamp: string;
  memory?: string;
}

const demoConversation: Message[] = [
  {
    id: 1,
    text: "Hi, I need to reschedule my appointment for tomorrow",
    sender: "customer",
    channel: "WhatsApp",
    timestamp: "2 days ago",
  },
  {
    id: 2,
    text: "Of course! I can see you have an appointment with Dr. Sharma tomorrow at 3 PM for your knee pain consultation. Would you like to move it to Thursday at 2 PM or Friday at 10 AM?",
    sender: "ai",
    channel: "WhatsApp",
    timestamp: "2 days ago",
    memory: "Identified: Sarah M., Appointment #2847, Dr. Sharma, Knee pain",
  },
  {
    id: 3,
    text: "Thursday 2 PM works, thanks!",
    sender: "customer",
    channel: "WhatsApp",
    timestamp: "2 days ago",
  },
  {
    id: 4,
    text: "Perfect! I've rescheduled your appointment to Thursday at 2 PM with Dr. Sharma. You'll receive a confirmation email shortly. Is there anything else I can help you with?",
    sender: "ai",
    channel: "WhatsApp",
    timestamp: "2 days ago",
  },
  {
    id: 5,
    text: "*Calling...*",
    sender: "customer",
    channel: "Phone",
    timestamp: "Today, 1:30 PM",
  },
  {
    id: 6,
    text: "Hello! This is Metro Medical Center's AI assistant. I see you're calling about your appointment. Are you calling to confirm your rescheduled appointment with Dr. Sharma tomorrow at 2 PM?",
    sender: "ai",
    channel: "Phone",
    timestamp: "Today, 1:30 PM",
    memory: "Cross-channel recall: WhatsApp conversation 2 days ago",
  },
  {
    id: 7,
    text: "Yes, and I also wanted to ask if I should bring my previous X-rays",
    sender: "customer",
    channel: "Phone",
    timestamp: "Today, 1:31 PM",
  },
  {
    id: 8,
    text: "Great question! Since this is a follow-up for your knee pain, Dr. Sharma would definitely want to review your previous X-rays. Please bring them along with your insurance card and ID. The appointment is confirmed for tomorrow at 2 PM. We'll send you a reminder text 2 hours before. Anything else?",
    sender: "ai",
    channel: "Phone",
    timestamp: "Today, 1:31 PM",
    memory: "Added: Patient has X-rays from previous visit",
  },
];

export default function LiveDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showMemory, setShowMemory] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPlaying || currentIndex >= demoConversation.length) {
      if (currentIndex >= demoConversation.length) {
        setTimeout(() => {
          setMessages([]);
          setCurrentIndex(0);
          setIsPlaying(true);
        }, 4000);
      }
      return;
    }

    const timeout = setTimeout(() => {
      setMessages((prev) => [...prev, demoConversation[currentIndex]]);
      if (demoConversation[currentIndex].memory) {
        setShowMemory(currentIndex);
        setTimeout(() => setShowMemory(null), 3000);
      }
      setCurrentIndex((prev) => prev + 1);
    }, currentIndex === 0 ? 500 : 2500);

    return () => clearTimeout(timeout);
  }, [currentIndex, isPlaying]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "WhatsApp":
        return <MessageSquare className="w-4 h-4" />;
      case "Phone":
        return <Phone className="w-4 h-4" />;
      case "Email":
        return <Mail className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getChannelColor = (channel: string) => {
    switch (channel) {
      case "WhatsApp":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Phone":
        return "bg-[#00d4ff]/20 text-[#00d4ff] border-[#00d4ff]/30";
      case "Email":
        return "bg-[#ffd700]/20 text-[#ffd700] border-[#ffd700]/30";
      default:
        return "bg-white/10 text-gray-300 border-white/10";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a0b2e] to-[#2d1b69] rounded-t-2xl p-6 flex items-center justify-between border border-white/10 border-b-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#ff006e] rounded-xl flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg">Solution AI Demo</h3>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Live Demo - Auto-playing
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm">Watch how AI remembers across channels</span>
          <Sparkles className="w-5 h-5 text-[#00d4ff]" />
        </div>
      </div>

      {/* Chat Container */}
      <div className="glass-card rounded-t-none border-t-0 overflow-hidden">
        {/* Channel Timeline */}
        <div className="bg-white/5 px-6 py-3 border-b border-white/10 flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400">Timeline:</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-md text-xs font-medium border ${messages.some(m => m.channel === "WhatsApp") ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-white/5 text-gray-500 border-white/10"}`}>
              WhatsApp - 2 days ago
            </span>
            <span className="text-gray-500">→</span>
            <span className={`px-2 py-1 rounded-md text-xs font-medium border ${messages.some(m => m.channel === "Phone") ? "bg-[#00d4ff]/20 text-[#00d4ff] border-[#00d4ff]/30" : "bg-white/5 text-gray-500 border-white/10"}`}>
              Phone - Today
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[400px] overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className={`flex ${message.sender === "customer" ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[80%] ${message.sender === "customer" ? "order-2" : "order-1"}`}>
                  {/* Avatar and Channel Badge */}
                  <div className={`flex items-center gap-2 mb-1 ${message.sender === "customer" ? "" : "justify-end"}`}>
                    {message.sender === "customer" ? (
                      <>
                        <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="text-xs text-gray-400 font-medium">Sarah M.</span>
                      </>
                    ) : (
                      <>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border ${getChannelColor(message.channel)}`}>
                          {getChannelIcon(message.channel)}
                          {message.channel}
                        </span>
                        <span className="text-xs text-gray-400">Solution AI</span>
                        <div className="w-8 h-8 bg-gradient-to-br from-[#00d4ff] to-[#ff006e] rounded-full flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      message.sender === "customer"
                        ? "bg-white/10 text-white rounded-tl-none border border-white/10"
                        : "bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] text-white rounded-tr-none shadow-lg"
                    }`}
                  >
                    {message.text}
                  </div>
                  <div className={`text-xs text-gray-500 mt-1 ${message.sender === "ai" ? "text-right" : ""}`}>
                    {message.timestamp}
                  </div>

                  {/* Memory Indicator */}
                  <AnimatePresence>
                    {showMemory === index && message.memory && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.9 }}
                        className={`mt-2 ${message.sender === "ai" ? "text-right" : ""}`}
                      >
                        <div className="inline-flex items-center gap-2 px-3 py-2 bg-[#00d4ff]/10 border border-[#00d4ff]/30 rounded-lg text-xs text-[#00d4ff]">
                          <Sparkles className="w-3 h-3" />
                          <span className="font-medium">AI Memory:</span>
                          <span>{message.memory}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />

          {/* Typing Indicator */}
          {isPlaying && currentIndex < demoConversation.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-end"
            >
              <div className="bg-white/10 rounded-2xl px-4 py-3 flex items-center gap-1 border border-white/10">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                  className="w-2 h-2 bg-[#00d4ff] rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                  className="w-2 h-2 bg-[#ff006e] rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                  className="w-2 h-2 bg-[#00d4ff] rounded-full"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-white/10 p-4 bg-white/5">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Try typing a message... (Demo mode - auto-plays)"
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] focus:ring-2 focus:ring-[#00d4ff]/20 transition-all"
              disabled
            />
            <button className="w-11 h-11 bg-gradient-to-r from-[#00d4ff] to-[#ff006e] hover:opacity-90 rounded-xl flex items-center justify-center text-white transition-opacity shadow-lg shadow-[#00d4ff]/20">
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            This is a live simulation. In production, this would connect to your actual AI backend.
          </p>
        </div>
      </div>
    </div>
  );
}

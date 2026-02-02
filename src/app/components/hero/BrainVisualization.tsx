"use client";

import { motion } from "framer-motion";
import {
  Phone,
  MessageSquare,
  Mail,
  Smartphone,
  Globe,
  Send,
  Instagram,
  Brain,
} from "lucide-react";

const channels = [
  { icon: Phone, color: "#00d4ff", delay: 0, label: "Voice" },
  { icon: MessageSquare, color: "#ff006e", delay: 0.5, label: "Chat" },
  { icon: Mail, color: "#ffd700", delay: 1, label: "Email" },
  { icon: Smartphone, color: "#10b981", delay: 1.5, label: "SMS" },
  { icon: Globe, color: "#8b5cf6", delay: 2, label: "WhatsApp" },
  { icon: Send, color: "#f59e0b", delay: 2.5, label: "Telegram" },
  { icon: Instagram, color: "#ec4899", delay: 3, label: "Instagram" },
];

export default function BrainVisualization() {
  return (
    <div className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full bg-gradient-to-r from-[#00d4ff]/20 via-[#ff006e]/20 to-[#8b5cf6]/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#ff006e" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {channels.map((_, index) => {
          const angle = (index * 360) / channels.length;
          const radius = 180;
          const x = Math.cos((angle * Math.PI) / 180) * radius;
          const y = Math.sin((angle * Math.PI) / 180) * radius;
          return (
            <motion.line
              key={index}
              x1="50%"
              y1="50%"
              x2={`calc(50% + ${x}px)`}
              y2={`calc(50% + ${y}px)`}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1.5, delay: index * 0.2 }}
            />
          );
        })}
      </svg>

      {/* Central Brain */}
      <motion.div
        className="relative z-10"
        animate={{
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Brain Glow */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] blur-2xl opacity-40"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Brain Container */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl border border-white/30 flex items-center justify-center glow-cyan">
          <Brain className="w-16 h-16 md:w-20 md:h-20 text-white" />
          
          {/* Pulse Rings */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#00d4ff]/30"
            animate={{
              scale: [1, 1.5, 1.5],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#ff006e]/30"
            animate={{
              scale: [1, 1.5, 1.5],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
              delay: 0.5,
            }}
          />
        </div>

        {/* Brain Label */}
        <motion.div
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <span className="text-white/80 text-sm font-medium bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
            Unified AI Brain
          </span>
        </motion.div>
      </motion.div>

      {/* Orbiting Channels */}
      {channels.map((channel, index) => {
        const angle = (index * 360) / channels.length;
        const radius = 180;

        return (
          <motion.div
            key={channel.label}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: Math.cos((angle * Math.PI) / 180) * radius - 28,
              y: Math.sin((angle * Math.PI) / 180) * radius - 28,
            }}
            transition={{
              duration: 0.8,
              delay: channel.delay * 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            <motion.div
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.2 }}
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                y: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                },
              }}
            >
              {/* Channel Node */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center backdrop-blur-xl border border-white/30 transition-all duration-300 group-hover:border-white/60"
                style={{
                  background: `linear-gradient(135deg, ${channel.color}30, ${channel.color}10)`,
                  boxShadow: `0 0 20px ${channel.color}40`,
                }}
              >
                <channel.icon
                  className="w-7 h-7"
                  style={{ color: channel.color }}
                />
              </div>

              {/* Channel Label */}
              <motion.div
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="text-white/80 text-xs font-medium bg-white/10 px-2 py-1 rounded backdrop-blur-sm">
                  {channel.label}
                </span>
              </motion.div>

              {/* Pulse Effect */}
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{ border: `2px solid ${channel.color}` }}
                animate={{
                  scale: [1, 1.3, 1.3],
                  opacity: [0.5, 0, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: channel.delay * 0.5,
                }}
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Decorative Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white/40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

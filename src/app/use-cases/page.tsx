"use client";

import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  Stethoscope,
  Home,
  UtensilsCrossed,
  Scissors,
  GraduationCap,
  Scale,
  Phone,
  MessageSquare,
  Mail,
  Clock,
  Calendar,
  CheckCircle,
  ArrowRight,
  Building2,
  PhoneCall,
} from "lucide-react";

const medicalJourney = [
  {
    icon: MessageSquare,
    channel: "SMS",
    title: "Initial Appointment Request",
    customer: "Patient: 'I need an appointment for knee pain'",
    ai: "AI: 'I can book you with Dr. Sharma (Orthopedic). Available slots: Tomorrow 3 PM or Friday 10 AM?'",
    memory: "Memory: Patient condition noted - knee pain, preferred Dr. Sharma",
    color: "#10b981",
  },
  {
    icon: PhoneCall,
    channel: "Voice Call",
    title: "Day-Before Reminder",
    customer: "AI calls patient",
    ai: "AI: 'Hi! Reminder for your appointment tomorrow at 3 PM with Dr. Sharma for your knee pain. Please bring your medical history and arrive 10 mins early.'",
    memory: "Memory: Reminder sent, appointment confirmed",
    color: "#2563eb",
  },
  {
    icon: Mail,
    channel: "Email",
    title: "Post-Visit Follow-up",
    customer: "AI sends email",
    ai: "AI: 'Thank you for visiting Dr. Sharma today! Your prescription is attached. Reorder medicines here: [link]. How is your knee feeling?'",
    memory: "Memory: Visit completed, prescription sent, follow-up scheduled",
    color: "#f97316",
  },
];

const industries = [
  {
    icon: Home,
    title: "Real Estate",
    description:
      "Property matching across WhatsApp inquiries and follow-up calls. AI remembers budget, location preferences, and viewing history.",
    color: "#6366f1",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    description:
      "Reservation management, dietary preferences tracking, and proactive promotional outreach to regular customers.",
    color: "#f59e0b",
  },
  {
    icon: Scissors,
    title: "Salons & Spas",
    description:
      "Appointment booking with stylist preferences, service history, and automated reminder calls.",
    color: "#ec4899",
  },
  {
    icon: GraduationCap,
    title: "Tutoring Centers",
    description:
      "Student progress tracking across sessions, automated parent updates, and scheduling optimization.",
    color: "#3b82f6",
  },
  {
    icon: Scale,
    title: "Law Firms",
    description:
      "Client communication management, case progress updates, and appointment coordination across multiple touchpoints.",
    color: "#6366f1",
  },
];

const stats = [
  { value: "70%", label: "Reduction in No-Shows", icon: Calendar },
  { value: "24/7", label: "Patient Support", icon: Clock },
  { value: "90%", label: "Patient Satisfaction", icon: CheckCircle },
];

export default function UseCasesPage() {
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
              <Building2 className="w-4 h-4 text-blue-600" />
              <span className="text-slate-700 text-sm font-medium">Industry Solutions</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              From <span className="gradient-text">Clinics</span> to{" "}
              <span className="gradient-text">Restaurants</span>
            </h1>

            <p className="text-lg text-slate-600">
              AI that understands your business. See how Solution AI transforms
              customer interactions across industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Medical Clinic - Featured Section */}
      <section className="py-20 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-center gap-6 mb-12"
          >
            <div className="w-16 h-16 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center">
              <Stethoscope className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Medical Clinic
              </h2>
              <p className="text-slate-600">
                Complete patient journey management with unified memory
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <stat.icon className="w-6 h-6 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Journey Timeline */}
          <div className="space-y-6">
            {medicalJourney.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="card p-6 md:p-8 relative overflow-hidden"
                style={{ borderLeft: `4px solid ${step.color}` }}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Channel Badge */}
                  <div className="flex-shrink-0">
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
                      style={{
                        background: `${step.color}15`,
                        color: step.color,
                        border: `1px solid ${step.color}30`,
                      }}
                    >
                      <step.icon className="w-4 h-4" />
                      {step.channel}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <h3 className="text-xl font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <div className="space-y-2">
                      <p className="text-slate-700">
                        <span className="text-slate-400">→</span> {step.customer}
                      </p>
                      <p className="text-slate-700">
                        <span className="text-blue-600">←</span>{" "}
                        {step.ai}
                      </p>
                    </div>
                    <div
                      className="inline-block px-3 py-1.5 rounded-lg text-xs font-medium"
                      style={{
                        background: `${step.color}10`,
                        color: step.color,
                        border: `1px solid ${step.color}20`,
                      }}
                    >
                      {step.memory}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Result */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 card p-6 text-center bg-green-50 border-green-200"
          >
            <p className="text-slate-700 text-lg">
              <span className="text-green-600 font-semibold">
                Result:
              </span>{" "}
              Clinic reduces no-shows by 70%, improves patient satisfaction, and
              frees up front-desk staff for critical tasks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Other Industries */}
      <section className="py-20 relative bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              More Industries
            </h2>
            <p className="text-slate-600">
              Solution AI adapts to any business that communicates with
              customers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div
                  className="card h-full group cursor-pointer"
                  style={{ borderTop: `3px solid ${industry.color}` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                    style={{
                      background: `${industry.color}15`,
                    }}
                  >
                    <industry.icon
                      className="w-6 h-6"
                      style={{ color: industry.color }}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {industry.description}
                  </p>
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
                What&apos;s Your Industry?
              </h2>
              <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                We customize Solution AI for your specific business needs. Let&apos;s
                discuss how unified memory can transform your customer
                interactions.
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

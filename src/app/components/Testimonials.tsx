"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Solution AI has completely transformed how we handle patient inquiries. Our no-show rate dropped by 70% in the first month. The AI actually remembers each patient's history - it's like having a superhuman receptionist.",
    author: "Dr. Priya Sharma",
    role: "Orthopedic Surgeon",
    company: "Metro Medical Center",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    metric: "70% reduction in no-shows",
  },
  {
    quote: "We were skeptical about AI handling our luxury real estate clients. But Solution AI impressed everyone - it remembers every property preference, budget constraint, and even follows up at the perfect time. We've closed 40% more deals.",
    author: "Michael Chen",
    role: "Managing Partner",
    company: "Prime Properties NYC",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    metric: "40% increase in closed deals",
  },
  {
    quote: "Our restaurant gets 200+ reservation requests daily. Solution AI handles them all instantly, remembers regulars' preferences, and even suggests wine pairings based on past orders. It's increased our table turnover by 25%.",
    author: "Isabella Romano",
    role: "Owner & Head Chef",
    company: "Trattoria Milano",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    metric: "25% faster table turnover",
  },
  {
    quote: "As a law firm, we can't afford to miss client details. Solution AI tracks every case milestone, remembers document deadlines, and proactively reminds clients. Our billable hours have never been more accurate.",
    author: "James Morrison",
    role: "Senior Partner",
    company: "Morrison & Associates",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    metric: "99.8% accuracy in case tracking",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-sm font-medium mb-6">
            <Quote className="w-4 h-4" />
            Customer Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Trusted by businesses that care about their customers
          </h2>
          <p className="text-lg text-gray-400">
            See how real businesses are transforming their customer experience with unified AI memory.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card hover:shadow-lg hover:shadow-[#00d4ff]/10 transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#ffd700] text-[#ffd700]" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Metric Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#00d4ff]/10 border border-[#00d4ff]/30 rounded-lg text-[#00d4ff] text-sm font-semibold mb-6">
                {testimonial.metric}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-sm text-gray-400">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 glass-card"
        >
          {[
            { value: "500+", label: "Businesses onboarded" },
            { value: "2M+", label: "Conversations handled" },
            { value: "98%", label: "Customer satisfaction" },
            { value: "24/7", label: "Always available" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

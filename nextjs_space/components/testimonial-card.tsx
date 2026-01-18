"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  testimonial: {
    name: string;
    position: string;
    cruiseLine?: string | null;
    shipName?: string | null;
    content: string;
    rating: number;
  };
  index?: number;
}

export function TestimonialCard({
  testimonial,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
    >
      <Quote className="w-10 h-10 text-teal-200 mb-4" />
      <p className="text-slate-700 leading-relaxed mb-6">
        {testimonial?.content ?? ''}
      </p>
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < (testimonial?.rating ?? 0)
                ? "text-amber-400 fill-amber-400"
                : "text-slate-200"
            }`}
          />
        ))}
      </div>
      <div>
        <p className="font-semibold text-slate-900">{testimonial?.name ?? ''}</p>
        <p className="text-sm text-slate-600">{testimonial?.position ?? ''}</p>
        {testimonial?.cruiseLine && (
          <p className="text-sm text-teal-600">{testimonial.cruiseLine}</p>
        )}
      </div>
    </motion.div>
  );
}

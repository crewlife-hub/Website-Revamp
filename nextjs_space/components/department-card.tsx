"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Utensils,
  ChefHat,
  Music,
  Wrench,
  Sparkles,
  ShoppingBag,
  Heart,
  Baby,
  Dice5,
  Stethoscope,
} from "lucide-react";
import { IMAGES } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Utensils,
  ChefHat,
  Music,
  Wrench,
  Sparkles,
  ShoppingBag,
  Heart,
  Baby,
  Dice5,
  Stethoscope,
};

interface DepartmentCardProps {
  department: {
    id: string;
    name: string;
    icon: string;
  };
  index?: number;
}

export function DepartmentCard({ department, index = 0 }: DepartmentCardProps) {
  const Icon = iconMap[department?.icon ?? ''] || Utensils;
  const imageUrl = IMAGES.departments?.[department?.id ?? ''] ?? '';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <Link
        href={`/jobs?department=${department?.id ?? ''}`}
        className="group block relative aspect-square rounded-2xl overflow-hidden"
      >
        {/* Background Image */}
        <Image
          src={imageUrl}
          alt={department?.name ?? 'Department'}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
          <div className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full mb-3 group-hover:bg-teal-500 transition-colors">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-white text-center">
            {department?.name ?? 'Department'}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}

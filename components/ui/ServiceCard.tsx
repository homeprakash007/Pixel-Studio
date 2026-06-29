"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Code2,
  TrendingUp,
  Megaphone,
} from "lucide-react";

const iconMap = {
  Palette,
  Code2,
  TrendingUp,
  Megaphone,
};

interface ServiceCardProps {
  icon: keyof typeof iconMap;
  title: string;
  description: string;
  index: number;
}

export default function ServiceCard({
  icon,
  title,
  description,
  index,
}: ServiceCardProps) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-[#16161e] border border-[#2a2a3a] rounded-2xl p-8
                 hover:border-purple-500/40 hover:-translate-y-2 transition-all duration-300
                 dark:bg-[#16161e] dark:border-[#2a2a3a]"
    >
      {/* Icon Container */}
      <div
        className="w-14 h-14 rounded-xl bg-purple-500/10 border border-purple-500/20
                   flex items-center justify-center mb-6
                   group-hover:bg-purple-500/20 transition-colors duration-300"
      >
        <Icon size={26} className="text-purple-400" />
      </div>

      <h3 className="text-xl font-semibold text-white mb-3 font-display">
        {title}
      </h3>

      <p className="text-gray-400 leading-relaxed text-sm">
        {description}
      </p>
    </motion.div>
  );
}
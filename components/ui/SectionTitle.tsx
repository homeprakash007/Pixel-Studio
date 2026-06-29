"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  badge: string;
  title: string;
  subtitle: string;
}

export default function SectionTitle({ badge, title, subtitle }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-2xl mx-auto"
    >
      <span
        className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30
                   bg-purple-500/10 text-purple-400 text-sm font-medium mb-4"
      >
        {badge}
      </span>
      <h2 className="text-4xl sm:text-5xl font-bold text-white font-display mb-4 leading-tight">
        {title}
      </h2>
      <p className="text-gray-400 text-lg leading-relaxed">{subtitle}</p>
    </motion.div>
  );
}

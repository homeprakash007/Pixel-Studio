"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Project } from "@/types";

interface PortfolioCardProps {
  project: Project;
  index: number;
}

export default function PortfolioCard({ project, index }: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative rounded-2xl overflow-hidden border border-[#2a2a3a]
                 hover:border-purple-500/40 transition-all duration-300 cursor-pointer"
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#16161e]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Hover overlay */}
        <div
          className="absolute inset-0 bg-purple-900/70 opacity-0
                     group-hover:opacity-100 transition-opacity duration-300
                     flex items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <ExternalLink className="text-white" size={22} />
          </div>
        </div>
      </div>

      {/* Card footer */}
      <div className="bg-[#16161e] px-5 py-4">
        <span className="text-xs text-purple-400 font-medium uppercase tracking-wider">
          {project.category}
        </span>
        <h3 className="text-white font-semibold mt-1 font-display">
          {project.title}
        </h3>
      </div>
    </motion.div>
  );
}

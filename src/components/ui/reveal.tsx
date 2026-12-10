"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const EASE_OUT = [0.2, 0, 0, 1] as const;

interface RevealProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

/**
 * Fades its content in and lifts it 16px the first time it enters the viewport.
 *
 * @param index - Position in a list. Each step adds 60ms of delay, capped at 240ms.
 */
export function Reveal({ children, index = 0, className }: RevealProps) {
  return (
    <motion.div
      className={cn("h-full", className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

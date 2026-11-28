"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { MOTION } from "@/lib/motion";

export function SharedText({
  layoutId,
  className,
  children,
}: {
  layoutId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.span
      layoutId={layoutId}
      data-shared={layoutId}
      className={className}
      transition={{
        layout: { duration: MOTION.slow, delay: 0.05, ease: MOTION.ease },
      }}
    >
      {children}
    </motion.span>
  );
}

"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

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
        layout: { duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      {children}
    </motion.span>
  );
}

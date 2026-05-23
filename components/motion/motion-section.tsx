"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeIn, staggerContainer, staggerItem } from "@/lib/motions";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Props = HTMLMotionProps<"section"> & {
  stagger?: boolean;
};

export function MotionSection({ stagger, children, ...props }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-64px" }}
      variants={reduced ? fadeIn : stagger ? staggerContainer : fadeIn}
      {...props}
    >
      {children}
    </motion.section>
  );
}

export function MotionItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={reduced ? fadeIn : staggerItem}
      className={className}
    >
      {children}
    </motion.div>
  );
}

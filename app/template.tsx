"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const DURATION = 0.78;
const EASE = [0.33, 0.5, 0.35, 0.98];

export default function Template({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className="page-transition"
        initial={{
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
          filter: "blur(4px)",
        }}
        animate={{
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          filter: "blur(0px)",
        }}
        exit={{
          clipPath: "inset(0 0 0 100%)",
          opacity: 0,
          filter: "blur(4px)",
        }}
        transition={{
          duration: DURATION,
          ease: EASE,
        }}
      >
        <motion.div
          className="page-transition__scan"
          initial={{ left: "0%", opacity: 1 }}
          animate={{ left: "100%", opacity: 0 }}
          exit={{ left: "100%", opacity: 0 }}
          transition={{ duration: DURATION, ease: EASE }}
          aria-hidden="true"
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

"use client";

import type { PropsWithChildren } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TopNavbar from "./TopNavbar";

export default function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-dvh bg-[radial-gradient(1000px_circle_at_20%_10%,rgba(99,102,241,0.18),transparent_50%),radial-gradient(800px_circle_at_80%_0%,rgba(56,189,248,0.18),transparent_55%),radial-gradient(900px_circle_at_50%_100%,rgba(167,139,250,0.14),transparent_60%)] dark:bg-black">

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_10%_10%,rgba(99,102,241,0.35),transparent_60%),radial-gradient(900px_circle_at_90%_30%,rgba(56,189,248,0.25),transparent_55%),radial-gradient(700px_circle_at_50%_90%,rgba(167,139,250,0.2),transparent_60%)] dark:opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-transparent dark:from-black/50" />
      </motion.div>

      <DecorShapes />

      <div className="relative z-10">
        <TopNavbar />
        <div className="mx-auto w-full max-w-3xl px-4">{children}</div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 h-40 bg-gradient-to-t from-indigo-500/10 via-transparent to-transparent dark:from-indigo-500/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </AnimatePresence>
    </div>
  );
}

function DecorShapes() {
  return (
    <>
      <FloatingShape className="left-[-140px] top-[140px]" size={260} gradient="from-indigo-500/25 to-sky-500/10" delay={0} />
      <FloatingShape className="right-[-160px] top-[40px]" size={300} gradient="from-fuchsia-500/20 to-indigo-500/10" delay={0.35} />
      <FloatingShape className="left-[10%] bottom-[-160px]" size={340} gradient="from-sky-500/18 to-emerald-500/10" delay={0.7} />
      <FloatingShape className="right-[8%] bottom-[-120px]" size={240} gradient="from-indigo-500/18 to-purple-500/10" delay={1.05} />
    </>
  );
}

function FloatingShape({
  className,
  size,
  gradient,
  delay,
}: {
  className: string;
  size: number;
  gradient: string;
  delay: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute z-0 ${className}`}
      initial={{ opacity: 0, transform: "translateY(12px) scale(0.98)" }}
      animate={{ opacity: [0.65, 0.95, 0.65], y: [-10, 10, -10], rotate: [0, 10, 0] }}
      transition={{ duration: 7, delay, repeat: Infinity, ease: "easeInOut" }}
      style={{ width: size, height: size }}
    >
      <div className={`h-full w-full rounded-[40%] bg-gradient-to-br ${gradient} blur-3xl opacity-75`} />
    </motion.div>
  );
}


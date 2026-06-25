"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
  // Keyed by question index so the timer resets when question changes.
  resetKey: string | number;
  durationSeconds?: number; // default 30
  isPaused?: boolean;
  onExpire: () => void;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function QuestionCountdownTimer({
  resetKey,
  durationSeconds = 30,
  isPaused = false,
  onExpire,
}: Props) {
  const [remaining, setRemaining] = useState<number>(durationSeconds);
  const [hasExpired, setHasExpired] = useState(false);

  const radius = 22;
  const stroke = 4;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;

  const progress = useMemo(() => {
    const total = durationSeconds;
    if (!total) return 0;
    return clamp(remaining / total, 0, 1);
  }, [durationSeconds, remaining]);

  const dashOffset = circumference * (1 - progress);

  useEffect(() => {
    // Avoid setState synchronously inside effect body (lint rule).
    queueMicrotask(() => {
      setRemaining(durationSeconds);
      setHasExpired(false);
    });
  }, [resetKey, durationSeconds]);




  useEffect(() => {
    if (isPaused) return;
    if (hasExpired) return;

    const t = window.setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1;
        return next;
      });
    }, 1000);

    return () => {
      window.clearInterval(t);
    };
  }, [isPaused, hasExpired, resetKey]);

  useEffect(() => {
    if (remaining <= 0 && !hasExpired) {
      // Avoid setState synchronously inside effect body (lint rule).
      queueMicrotask(() => {
        setHasExpired(true);
        onExpire();
      });
    }
  }, [remaining, hasExpired, onExpire]);




  const label = `${remaining}s`;

  return (
    <div className="flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={resetKey}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          <svg
            width={radius * 2}
            height={radius * 2}
            viewBox={`0 0 ${radius * 2} ${radius * 2}`}
            className="block"
            aria-label="Countdown timer"
            role="img"
          >
            <circle
              stroke="rgba(0,0,0,0.08)"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            <circle
              stroke={remaining <= 10 ? "#ef4444" : "#6366f1"}
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{
                transition: "stroke-dashoffset 250ms linear",
              }}
              transform={`rotate(-90 ${radius} ${radius})`}
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`text-[11px] font-bold tabular-nums ${
                remaining <= 10
                  ? "text-rose-500 dark:text-rose-300"
                  : "text-indigo-600 dark:text-indigo-300"
              }`}
            >
              {label}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}


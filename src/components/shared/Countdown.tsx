"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// ─── Hook ─────────────────────────────────────────────────
const END_DATE = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0,
  });

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, END_DATE.getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  return timeLeft;
}

// ─── Flip digit ───────────────────────────────────────────
function FlipDigit({ value }: { value: string }) {
  return (
    <div className="relative h-8 overflow-hidden w-6 flex items-center justify-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 28, opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: "1.4rem",
            color: "#2d1a20",
            lineHeight: 1,
          }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// ─── Single time unit card ────────────────────────────────
function TimeUnit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");

  return (
    <div
      className="flex flex-col items-center gap-1 px-3 py-2.5 rounded-2xl"
      style={{
        backgroundColor: "rgba(255,248,250,0.97)",
        boxShadow: "0 4px 16px rgba(90,42,53,0.12)",
        minWidth: 64,
      }}
    >
      <div className="flex items-center">
        <FlipDigit value={padded[0]} />
        <FlipDigit value={padded[1]} />
      </div>
      <span
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#c4788a",
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Countdown export ─────────────────────────────────────
export function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown();

  return (
    <div className="flex items-center gap-2">
      <TimeUnit value={days} label="Days" />
      <Colon />
      <TimeUnit value={hours} label="Hrs" />
      <Colon />
      <TimeUnit value={minutes} label="Mins" />
      <Colon />
      <TimeUnit value={seconds} label="Secs" />
    </div>
  );
}

function Colon() {
  return (
    <span
      style={{
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 800,
        fontSize: "1.2rem",
        color: "rgba(255,248,250,0.7)",
        marginBottom: 14,
        userSelect: "none",
      }}
    >
      :
    </span>
  );
}
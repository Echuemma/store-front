"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, X } from "lucide-react";

export type ToastType = "wishlist-add" | "wishlist-remove" | "cart-add";

interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

// ── Singleton event bus ───────────────────────────────────
const listeners: Array<(toast: Toast) => void> = [];

export function fireToast(type: ToastType, message: string) {
  const toast: Toast = { id: Date.now().toString(), type, message };
  listeners.forEach((fn) => fn(toast));
}

// ── Individual toast pill ─────────────────────────────────
function ToastPill({ toast, onRemove }: { toast: Toast; onRemove: () => void }) {
  useEffect(() => {
    const t = setTimeout(onRemove, 3000);
    return () => clearTimeout(t);
  }, [onRemove]);

  const icon =
    toast.type === "cart-add" ? (
      <ShoppingBag size={14} />
    ) : (
      <Heart size={14} fill={toast.type === "wishlist-add" ? "currentColor" : "none"} />
    );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex items-center gap-2.5 pl-4 pr-3 py-3 rounded-2xl shadow-lg"
      style={{
        backgroundColor: "#fff8fa",
        border: "1px solid #f0c4ce",
        boxShadow: "0 8px 32px rgba(180,80,100,0.15)",
        minWidth: 220,
        maxWidth: 320,
      }}
    >
      <span style={{ color: "#c4788a" }}>{icon}</span>
      <span
        className="flex-1 text-sm"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "0.82rem",
          fontWeight: 600,
          color: "#2d1a20",
        }}
      >
        {toast.message}
      </span>
      <button
        onClick={onRemove}
        className="p-0.5 rounded-full hover:bg-[#fce8ed] transition-colors"
        style={{ color: "#c4a0ae" }}
      >
        <X size={12} />
      </button>
    </motion.div>
  );
}

// ── Toast container — mount once in layout ────────────────
export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (toast: Toast) => {
      setToasts((prev) => [...prev, toast]);
    };
    listeners.push(handler);
    return () => {
      const idx = listeners.indexOf(handler);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }, []);

  const remove = (id: string) =>
    setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2 items-end pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <ToastPill toast={toast} onRemove={() => remove(toast.id)} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
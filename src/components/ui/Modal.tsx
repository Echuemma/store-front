"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  showClose?: boolean;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  showClose = true,
}: ModalProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <RadixDialog.Portal forceMount>
            {/* Overlay */}
            <RadixDialog.Overlay asChild>
              <motion.div
                key="modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50"
                style={{
                  backgroundColor: "rgba(90, 42, 53, 0.4)",
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                }}
              />
            </RadixDialog.Overlay>

            {/* Content */}
            <RadixDialog.Content asChild>
              <motion.div
                key="modal-content"
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={cn(
                  "fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2",
                  "overflow-hidden rounded-3xl outline-none",
                  className
                )}
                style={{
                  backgroundColor: "#fff8fa",
                  boxShadow:
                    "0 32px 80px rgba(90, 42, 53, 0.2), 0 8px 24px rgba(90,42,53,0.1)",
                }}
              >
                {/* Decorative top strip */}
                <div
                  className="h-1 w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #c4788a, #d4849a, #c4788a)",
                  }}
                />

                <div className="p-7">
                  {/* Header */}
                  {(title || showClose) && (
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div>
                        {title && (
                          <RadixDialog.Title
                            style={{
                              fontFamily: "'Italiana', Georgia, serif",
                              fontSize: "1.6rem",
                              color: "#2d1a20",
                              lineHeight: 1.1,
                            }}
                          >
                            {title}
                          </RadixDialog.Title>
                        )}
                        {description && (
                          <RadixDialog.Description
                            className="mt-1"
                            style={{
                              fontFamily: "'Cormorant Garamond', Georgia, serif",
                              fontStyle: "italic",
                              fontSize: "0.95rem",
                              color: "#8a5a68",
                            }}
                          >
                            {description}
                          </RadixDialog.Description>
                        )}
                      </div>

                      {showClose && (
                        <RadixDialog.Close
                          className={cn(
                            "shrink-0 flex items-center justify-center h-8 w-8 rounded-full",
                            "transition-colors duration-200 outline-none",
                            "hover:bg-[#fce8ed]",
                            "focus-visible:ring-2 focus-visible:ring-[#c4788a]/40"
                          )}
                          style={{ color: "#c0a0b0" }}
                        >
                          <X size={16} />
                        </RadixDialog.Close>
                      )}
                    </div>
                  )}

                  {/* Body */}
                  {children}
                </div>
              </motion.div>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}

// Re-export trigger for convenience
export const ModalTrigger = RadixDialog.Trigger;
export const ModalClose = RadixDialog.Close;
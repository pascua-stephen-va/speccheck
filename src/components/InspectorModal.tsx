import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Terminal } from 'lucide-react';
import { InspectedComponent } from '../types/hardware';
import {
  modalBackdropVariants,
  modalDialogVariants,
  SPRING_SNAPPY,
} from '../utils/motion';

interface InspectorModalProps {
  item: InspectedComponent | null;
  onClose: () => void;
}

export const InspectorModal: React.FC<InspectorModalProps> = ({ item, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (item) {
      window.addEventListener('keydown', handleKeyDown);
      setCopied(false);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const handleCopy = async () => {
    if (!item) return;
    const text = [
      `${item.title} (${item.category})`,
      item.subtitle,
      ...item.registers.map((r) => `${r.label}: ${r.value}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-modal-title"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            variants={modalDialogVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-lg bg-surface-container-low border border-outline-variant/40 rounded shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 px-4 py-3 bg-surface-container-lowest border-b border-outline-variant/25">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded bg-primary/15 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <Terminal className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-primary block">
                    {item.category}
                  </span>
                  <h3
                    id="inspector-modal-title"
                    className="font-display text-[18px] font-bold text-on-surface truncate"
                  >
                    {item.title}
                  </h3>
                  <p className="font-mono-tech text-[10px] text-outline truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                transition={SPRING_SNAPPY}
                onClick={onClose}
                aria-label="Close register inspector"
                className="p-1.5 rounded text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="p-4 space-y-2 max-h-[65vh] overflow-y-auto">
              {item.registers.map((reg, idx) => (
                <motion.div
                  key={reg.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.2 }}
                  className="flex items-center justify-between gap-4 p-2.5 bg-surface-container rounded border border-outline-variant/20"
                >
                  <span className="font-mono-tech text-[11px] text-outline">{reg.label}</span>
                  <span
                    className={`text-right text-[11px] font-semibold text-on-surface ${
                      reg.mono !== false ? 'font-mono-tech text-primary' : ''
                    }`}
                  >
                    {reg.value}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="px-4 py-3 bg-surface-container-lowest border-t border-outline-variant/25 flex items-center justify-between">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={SPRING_SNAPPY}
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-high hover:bg-surface-bright text-on-surface font-mono-tech text-[11px] border border-outline-variant/25 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-tertiary" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-primary" />
                )}
                <span>{copied ? 'Copied Dump' : 'Copy Registers'}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={SPRING_SNAPPY}
                onClick={onClose}
                className="px-4 py-1.5 rounded bg-primary-container text-on-primary-container font-mono-tech text-[11px] font-bold uppercase cursor-pointer"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

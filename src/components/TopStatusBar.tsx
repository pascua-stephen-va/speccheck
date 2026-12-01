import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Radar, Printer, X } from 'lucide-react';
import { HardwareProfile } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY } from '../utils/motion';

interface TopStatusBarProps {
  profile: HardwareProfile;
  lastScanText: string;
  isRescanning: boolean;
  onRescan: () => void;
  onPrint: () => void;
  searchQuery: string;
  onClearSearch: () => void;
}

export const TopStatusBar: React.FC<TopStatusBarProps> = ({
  profile,
  lastScanText,
  isRescanning,
  onRescan,
  onPrint,
  searchQuery,
  onClearSearch,
}) => {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={0}
      whileHover={{ y: -2 }}
      transition={SPRING_SNAPPY}
      className="w-full bg-surface-container-lowest rounded p-3 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sc-card no-print"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 min-w-0">
        <div className="flex items-center gap-1.5 bg-surface-container-high px-3 py-1 rounded border border-tertiary-container/30 badge-glow-green shrink-0">
          <span className="w-2 h-2 rounded-full bg-tertiary-container animate-ping" />
          <span className="font-mono-tech text-[11px] text-tertiary uppercase tracking-wider font-bold whitespace-nowrap">
            Probe Active
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[10px] text-on-surface-variant">
          <span className="text-primary font-semibold">{profile.kernelAgent}</span>
          <span className="text-outline-variant">·</span>
          <span className="text-on-surface">
            Direct-IO DMI Profiler via{' '}
            <a
              href="https://specs.webvi.be"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-primary hover:text-primary-fixed transition-colors"
            >
              specs.webvi.be
            </a>
          </span>
          <span className="text-outline-variant">·</span>
          <span className="bg-surface-container px-1.5 py-0.5 rounded text-tertiary font-medium">
            {lastScanText}
          </span>
          <AnimatePresence>
            {searchQuery && (
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={SPRING_SNAPPY}
                className="inline-flex items-center gap-1 bg-primary/15 text-primary px-2 py-0.5 rounded font-semibold"
              >
                Filter: &ldquo;{searchQuery}&rdquo;
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Clear active filter"
                  className="hover:text-on-surface cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <motion.button
          type="button"
          whileHover={{ y: -1, scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          transition={SPRING_SNAPPY}
          onClick={onRescan}
          disabled={isRescanning}
          className="flex items-center gap-1.5 bg-primary-container text-on-primary-container px-3.5 py-1.5 rounded font-mono-tech text-[11px] uppercase tracking-wider font-bold shadow-[0_0_12px_rgba(0,240,255,0.3)] hover:shadow-[0_0_18px_rgba(0,240,255,0.5)] cursor-pointer disabled:opacity-75 whitespace-nowrap"
        >
          {isRescanning ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Radar className="w-3.5 h-3.5" />
          )}
          <span>{isRescanning ? 'Sweeping Bus...' : 'Rescan Hardware'}</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -1, scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          transition={SPRING_SNAPPY}
          onClick={onPrint}
          className="flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-bright text-on-surface px-3.5 py-1.5 rounded font-mono-tech text-[11px] uppercase tracking-wider border border-outline-variant/25 cursor-pointer whitespace-nowrap"
        >
          <Printer className="w-3.5 h-3.5 text-secondary" />
          <span>Print</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

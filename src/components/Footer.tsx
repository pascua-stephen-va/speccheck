import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import darkLogo from '../assets/images/logo-webvibe-dark.png';
import lightLogo from '../assets/images/logo-webvibe-light.png';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '../utils/motion';

interface FooterProps {
  isDark: boolean;
  samplingMs: number;
}

export const Footer: React.FC<FooterProps> = ({ isDark, samplingMs }) => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT_EXPO }}
      className="w-full bg-surface-container-lowest py-5 px-4 sm:px-6 mt-6 border-t border-outline-variant/25 shadow-[0_-1px_8px_rgba(0,0,0,0.08)] dark:shadow-[0_-1px_8px_rgba(0,0,0,0.3)] no-print"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10px] text-outline">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container inline-block animate-ping" />
            <span className="text-tertiary font-bold tracking-wider uppercase">SpecCheck Core</span>
            <a
              href="https://specs.webvi.be"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              specs.webvi.be
            </a>
          </div>
          <span className="text-outline-variant">·</span>
          <span>PCIe Gen5 Active</span>
          <span className="text-outline-variant">·</span>
          <span>Sampling Rate: {samplingMs}ms</span>
        </div>

        {/* Powered by WebVibe with Framer Motion dynamic theme logo crossfade */}
        <div className="flex items-center gap-2.5">
          <span className="font-mono-tech text-[10px] text-outline uppercase tracking-wider">
            Powered by
          </span>
          <motion.a
            href="https://webvi.be"
            target="_blank"
            rel="noopener noreferrer"
            title="WebVibe Technologies"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="inline-flex items-center h-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={isDark ? 'dark-logo' : 'light-logo'}
                src={isDark ? darkLogo : lightLogo}
                alt="WebVibe"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </AnimatePresence>
          </motion.a>
        </div>

        <div className="font-mono-tech text-[10px] text-outline-variant">
          © 2026 SpecCheck. Powered by WebVibe. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
};

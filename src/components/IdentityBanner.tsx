import React from 'react';
import { motion } from 'motion/react';
import { Server, Laptop, Cpu, Terminal } from 'lucide-react';
import { HardwareProfile } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY } from '../utils/motion';

interface IdentityBannerProps {
  profile: HardwareProfile;
}

export const IdentityBanner: React.FC<IdentityBannerProps> = ({ profile }) => {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={1}
      className="relative w-full bg-surface-container-low rounded p-4 mb-4 shadow-md overflow-hidden sc-card"
    >
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 relative z-10">
        {/* Device Hostname */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={SPRING_SNAPPY}
          className="flex items-start gap-3 p-3 bg-surface-container rounded border border-outline-variant/20 hover:border-primary/30"
        >
          <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
            <Server className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono-tech text-[9px] text-outline uppercase tracking-wider">
              Device Hostname
            </span>
            <span className="font-display text-[15px] 2xl:text-[17px] leading-tight text-primary font-bold truncate mt-0.5">
              {profile.hostname}
            </span>
            <span className="font-mono-tech text-[10px] text-tertiary flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container inline-block animate-pulse" />
              {profile.workstationTier}
            </span>
          </div>
        </motion.div>

        {/* OS Environment */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={SPRING_SNAPPY}
          className="flex items-start gap-3 p-3 bg-surface-container rounded border border-outline-variant/20 hover:border-secondary/30"
        >
          <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center text-secondary shrink-0">
            <Laptop className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono-tech text-[9px] text-outline uppercase tracking-wider">
              OS Environment
            </span>
            <span className="font-mono-tech text-[13px] text-on-surface font-semibold truncate mt-0.5">
              {profile.osFull}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant truncate mt-1">
              {profile.osBuild}
            </span>
          </div>
        </motion.div>

        {/* System Motherboard */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={SPRING_SNAPPY}
          className="flex items-start gap-3 p-3 bg-surface-container rounded border border-outline-variant/20 hover:border-tertiary/30"
        >
          <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center text-tertiary shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono-tech text-[9px] text-outline uppercase tracking-wider">
              System Motherboard
            </span>
            <span className="font-mono-tech text-[13px] text-on-surface font-semibold truncate mt-0.5">
              {profile.motherboard}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant truncate mt-1">
              {profile.motherboardSpec}
            </span>
          </div>
        </motion.div>

        {/* Firmware / BIOS */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={SPRING_SNAPPY}
          className="flex items-start gap-3 p-3 bg-surface-container rounded border border-outline-variant/20 hover:border-primary-fixed/30"
        >
          <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center text-primary-fixed shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono-tech text-[9px] text-outline uppercase tracking-wider">
              Firmware / BIOS
            </span>
            <span className="font-mono-tech text-[13px] text-on-surface font-semibold truncate mt-0.5">
              {profile.biosVersion}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant truncate mt-1">
              {profile.biosRelease}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

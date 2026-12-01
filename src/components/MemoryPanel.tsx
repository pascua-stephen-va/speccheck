import React from 'react';
import { motion } from 'motion/react';
import { MemoryStick } from 'lucide-react';
import { HardwareProfile, InspectedComponent } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY, SPRING_BAR } from '../utils/motion';

interface MemoryPanelProps {
  memory: HardwareProfile['memory'];
  onInspect: (item: InspectedComponent) => void;
  onExpandView?: () => void;
}

export const MemoryPanel: React.FC<MemoryPanelProps> = ({ memory, onInspect, onExpandView }) => {
  const usedPct = (memory.usedGb / memory.totalGb) * 100;
  const cachedPct = (memory.cachedStandbyGb / memory.totalGb) * 100;
  const availableGb = Math.max(0, memory.totalGb - memory.usedGb);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={3}
      whileHover={{ y: -2 }}
      transition={SPRING_SNAPPY}
      className="xl:col-span-5 bg-surface-container-low rounded p-3.5 shadow-md flex flex-col justify-between sc-card"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-2 mb-2.5 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
          <div className="flex items-center gap-2 min-w-0">
            <MemoryStick className="w-4 h-4 text-secondary shrink-0" />
            <button
              type="button"
              onClick={onExpandView}
              className="font-mono-tech text-[12px] text-secondary uppercase font-bold tracking-wider hover:underline cursor-pointer truncate"
            >
              Memory Architecture
            </button>
            <span className="bg-secondary-container text-on-secondary-container font-mono-tech text-[9px] px-1.5 py-0.5 rounded font-semibold whitespace-nowrap">
              {memory.typeLabel}
            </span>
          </div>
          <span className="font-mono-tech text-[9px] text-tertiary font-semibold badge-glow-green px-1.5 py-0.5 rounded whitespace-nowrap">
            {memory.profileBadge}
          </span>
        </div>

        {/* Kit Summary */}
        <div className="p-3 bg-surface-container rounded mb-3 border border-outline-variant/20">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="font-display text-[19px] leading-tight text-on-surface font-bold block truncate">
                {memory.kitName}
              </span>
              <span className="font-mono-tech text-[10px] text-outline block truncate mt-0.5">
                Part: {memory.partNumber}
              </span>
            </div>
            <span className="font-mono-tech text-[13px] text-primary font-bold whitespace-nowrap">
              {memory.speedMhz} MHz
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-[10px] text-on-surface-variant">
            <span>
              Timings: <strong className="text-primary">{memory.timings}</strong>
            </span>
            <span>
              VDD: <strong className="text-primary">{memory.vddVoltage}</strong>
            </span>
            <span>
              Mode: <strong className="text-tertiary">{memory.channelMode}</strong>
            </span>
          </div>
        </div>

        {/* Physical RAM Utilization Gauge */}
        <div className="p-2.5 bg-surface-container-lowest rounded mb-3 border border-outline-variant/15">
          <div className="flex items-center justify-between mb-1.5 font-mono-tech text-[10px]">
            <span className="text-outline uppercase">Physical RAM Utilization</span>
            <span className="text-on-surface">
              <strong className="text-secondary">{memory.usedGb.toFixed(1)} GB</strong> of{' '}
              {memory.totalGb.toFixed(1)} GB Used ({usedPct.toFixed(1)}%)
            </span>
          </div>
          <div className="w-full bg-surface-container-highest h-3 rounded overflow-hidden flex">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, usedPct)}%` }}
              transition={SPRING_BAR}
              className="bg-secondary-container h-full gauge-shimmer"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100 - usedPct, cachedPct)}%` }}
              transition={SPRING_BAR}
              className="bg-surface-tint/35 h-full"
            />
          </div>
          <div className="flex items-center justify-between mt-1.5 font-mono-tech text-[10px] text-outline">
            <span>Cached Standby: {memory.cachedStandbyGb.toFixed(1)} GB</span>
            <span className="text-tertiary font-medium">Available: {availableGb.toFixed(1)} GB</span>
          </div>
        </div>

        {/* 4 DIMM Slots */}
        <div className="space-y-1.5">
          <span className="font-mono-tech text-[10px] text-outline uppercase tracking-wider block mb-1">
            Populated Channel Topology ({memory.dimms.length}/{memory.dimms.length} Slots)
          </span>
          {memory.dimms.map((dimm) => (
            <motion.button
              key={dimm.slot}
              type="button"
              whileHover={{ x: 2, y: -1 }}
              whileTap={{ scale: 0.985 }}
              transition={SPRING_SNAPPY}
              onClick={() =>
                onInspect({
                  title: `${dimm.slot} SPD Diagnostics`,
                  category: 'DDR5 DIMM Module',
                  subtitle: dimm.spec,
                  registers: [
                    { label: 'Manufacturer', value: dimm.manufacturer },
                    { label: 'DRAM Die Revision', value: dimm.die },
                    { label: 'Part Number', value: dimm.partNumber, mono: true },
                    { label: 'Serial (SPD)', value: dimm.serialHex, mono: true },
                    { label: 'Timings / Clock', value: dimm.timings, mono: true },
                    {
                      label: 'PMIC VDD / Temp',
                      value: `${dimm.voltageV.toFixed(2)}V · ${dimm.tempC.toFixed(1)}°C`,
                      mono: true,
                    },
                  ],
                })
              }
              className="w-full p-2 bg-surface-container rounded flex items-center justify-between gap-2 text-on-surface font-mono-tech text-[10px] sc-chip cursor-pointer text-left"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-tertiary-container badge-glow-green shrink-0" />
                <span className="font-bold text-primary shrink-0">{dimm.slot}</span>
                <span className="text-outline truncate">{dimm.spec}</span>
              </div>
              <span className="text-tertiary font-semibold shrink-0 whitespace-nowrap">
                {dimm.tempC.toFixed(1)}°C · {dimm.status}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2.5 mt-2.5 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 text-outline font-mono-tech text-[10px]">
        <span>
          Page Pool: {memory.pagePoolMb} MB · Non-paged: {memory.nonPagedMb} MB
        </span>
        <span className="text-on-surface">
          tRFC: {memory.trfcCycles} cycles · Command Rate: {memory.commandRate}
        </span>
      </div>
    </motion.div>
  );
};

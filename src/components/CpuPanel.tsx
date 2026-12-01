import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Gauge } from 'lucide-react';
import { HardwareProfile, InspectedComponent } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY, SPRING_BAR } from '../utils/motion';

interface CpuPanelProps {
  cpu: HardwareProfile['cpu'];
  onInspect: (item: InspectedComponent) => void;
  onExpandView?: () => void;
}

export const CpuPanel: React.FC<CpuPanelProps> = ({ cpu, onInspect, onExpandView }) => {
  const avgLoad =
    cpu.cores.reduce((acc, c) => acc + c.loadPct, 0) / Math.max(1, cpu.cores.length);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={2}
      whileHover={{ y: -2 }}
      transition={SPRING_SNAPPY}
      className="xl:col-span-7 bg-surface-container-low rounded p-3.5 shadow-md flex flex-col justify-between sc-card"
    >
      <div>
        {/* Section Header */}
        <div className="flex items-center justify-between pb-2 mb-2.5 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
          <div className="flex items-center gap-2 min-w-0">
            <Cpu className="w-4 h-4 text-primary shrink-0" />
            <button
              type="button"
              onClick={onExpandView}
              className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider hover:underline cursor-pointer truncate"
            >
              Central Processor (CPU)
            </button>
            <span className="bg-surface-container-high text-tertiary font-mono-tech text-[9px] px-1.5 py-0.5 rounded font-semibold badge-glow-green whitespace-nowrap">
              {cpu.brandBadge}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-on-surface-variant shrink-0">
            <span>{cpu.socket}</span>
            <span className="text-outline-variant">|</span>
            <span className="text-tertiary font-bold">{cpu.status}</span>
          </div>
        </div>

        {/* Processor Main Title & Active Clock */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 mb-3 p-3 bg-surface-container rounded border border-outline-variant/20">
          <div className="flex flex-col min-w-0">
            <span className="font-display text-[26px] leading-tight text-on-surface font-bold tracking-tight">
              {cpu.name}
            </span>
            <span className="font-mono-tech text-[11px] text-outline font-medium mt-0.5">
              {cpu.summary}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex flex-col text-right">
              <span className="font-mono-tech text-[9px] text-outline uppercase">
                Active Frequency
              </span>
              <span className="font-display text-[20px] leading-tight text-primary font-bold font-mono-tech">
                {cpu.activeFreqGhz.toFixed(2)} GHz
              </span>
            </div>
            <div className="w-11 h-11 rounded bg-surface-container-highest flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,240,255,0.18)]">
              <Gauge className="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>

        {/* 4 CPU Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Base Clock Reference',
                category: 'CPU Clock Generator',
                subtitle: cpu.cpuidSignature,
                registers: [
                  { label: 'BCLK Reference', value: `${cpu.baseBusMhz.toFixed(2)} MHz`, mono: true },
                  { label: 'Base Multiplier', value: `${(cpu.baseClockGhz * 10).toFixed(1)}x`, mono: true },
                  { label: 'Base Frequency', value: `${cpu.baseClockGhz.toFixed(2)} GHz`, mono: true },
                  { label: 'Spread Spectrum', value: 'Disabled (Precision)', mono: true },
                ],
              })
            }
            className="p-2.5 bg-surface-container-lowest rounded sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase block">
              Base Clock
            </span>
            <span className="font-mono-tech text-[13px] text-on-surface font-semibold block mt-0.5">
              {cpu.baseClockGhz.toFixed(2)} GHz
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant block mt-0.5">
              Reference Bus: {cpu.baseBusMhz}MHz
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Precision Boost Overdrive',
                category: 'CPU Peak Boost',
                subtitle: cpu.name,
                registers: [
                  { label: 'Single-Core Fmax', value: `${cpu.maxBoostGhz.toFixed(2)} GHz`, mono: true },
                  { label: 'Active All-Core', value: `${cpu.activeFreqGhz.toFixed(2)} GHz`, mono: true },
                  { label: 'Boost Override', value: 'Auto (+0 MHz)', mono: true },
                  { label: 'CPPC Preferred', value: 'C08 / C02', mono: true },
                ],
              })
            }
            className="p-2.5 bg-surface-container-lowest rounded sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase block">
              Max Boost
            </span>
            <span className="font-mono-tech text-[13px] text-primary-fixed font-semibold block mt-0.5">
              {cpu.maxBoostGhz.toFixed(2)} GHz
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant block mt-0.5">
              Single-Core Peak
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Package Thermal Telemetry',
                category: 'SMU Thermal Sensor',
                subtitle: 'Tctl / Tdie Die Junction',
                registers: [
                  { label: 'Tctl / Tdie', value: `${cpu.coreTempC.toFixed(1)} °C`, mono: true },
                  { label: 'TJMax Throttle', value: `${cpu.tjMaxC.toFixed(1)} °C`, mono: true },
                  { label: 'Thermal Headroom', value: `${(cpu.tjMaxC - cpu.coreTempC).toFixed(1)} °C`, mono: true },
                  { label: 'PROCHOT Status', value: 'INACTIVE (NOMINAL)', mono: true },
                ],
              })
            }
            className="p-2.5 bg-surface-container-lowest rounded sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase block">
              Core Temp
            </span>
            <span className="font-mono-tech text-[13px] text-tertiary-container font-semibold block mt-0.5">
              {cpu.coreTempC.toFixed(1)} °C
            </span>
            <span className="font-mono-tech text-[10px] text-tertiary block mt-0.5">
              TJMax: {cpu.tjMaxC.toFixed(1)} °C (Cool)
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Core Voltage & Power Delivery',
                category: 'SVID / SVI3 Telemetry',
                subtitle: 'VDDCR_CPU Voltage Regulator',
                registers: [
                  { label: 'Core VID', value: `${cpu.coreVoltageV.toFixed(3)} V`, mono: true },
                  { label: 'Package Power', value: `${cpu.packagePowerW.toFixed(1)} W`, mono: true },
                  { label: 'TDP Limit', value: `${cpu.tdpWatts} W`, mono: true },
                  { label: 'PPT Limit', value: `${Math.round(cpu.tdpWatts * 1.35)} W`, mono: true },
                ],
              })
            }
            className="p-2.5 bg-surface-container-lowest rounded sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase block">
              Core Voltage (VID)
            </span>
            <span className="font-mono-tech text-[13px] text-secondary font-semibold block mt-0.5">
              {cpu.coreVoltageV.toFixed(3)} V
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant block mt-0.5">
              TDP Spec: {cpu.tdpWatts}W
            </span>
          </motion.button>
        </div>

        {/* Silicon Cache Matrix */}
        <div className="p-2.5 bg-surface-container rounded mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono-tech text-[11px] text-on-surface font-bold uppercase tracking-wider">
              Silicon Cache Matrix
            </span>
            <span className="font-mono-tech text-[10px] text-outline">
              Total On-Die Cache: {cpu.totalCacheMb} MB
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono-tech text-[11px]">
            {cpu.caches.map((cache) => (
              <motion.button
                key={cache.level}
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                onClick={() =>
                  onInspect({
                    title: `${cache.level} Cache Subsystem`,
                    category: 'Silicon Cache Hierarchy',
                    subtitle: cache.label,
                    registers: [
                      { label: 'Capacity', value: cache.size, mono: true },
                      { label: 'Associativity', value: cache.associativity },
                      { label: 'Access Latency', value: cache.latencyNs, mono: true },
                    ],
                  })
                }
                className="p-2 bg-surface-container-low rounded flex items-center justify-between sc-chip cursor-pointer text-left"
              >
                <span className="text-on-surface-variant font-medium">{cache.label}</span>
                <span
                  className={`font-bold ${
                    cache.accent === 'tertiary' ? 'text-tertiary' : 'text-primary'
                  }`}
                >
                  {cache.size}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Realtime 16-Core Matrix Visualizer */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono-tech text-[10px] text-outline uppercase tracking-wider">
              Physical Core Topology Array (C01 - C{String(cpu.cores.length).padStart(2, '0')})
            </span>
            <span className="font-mono-tech text-[10px] text-primary font-semibold">
              Average Load: {avgLoad.toFixed(1)}%
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1">
            {cpu.cores.map((core) => {
              const isCCD0 = core.ccd === 'CCD0';
              return (
                <motion.button
                  key={core.id}
                  type="button"
                  whileHover={{ y: -3, scale: 1.06, zIndex: 10 }}
                  whileTap={{ scale: 0.94 }}
                  transition={SPRING_SNAPPY}
                  title={`Core ${core.label}: ${core.freqGhz.toFixed(2)} GHz @ ${core.loadPct}%`}
                  aria-label={`Inspect Core ${core.label} (${core.freqGhz.toFixed(1)} GHz, ${core.loadPct}% load)`}
                  onClick={() =>
                    onInspect({
                      title: `Physical Core ${core.label} (${core.ccd})`,
                      category: 'Core Register & Frequency State',
                      subtitle: `${cpu.name} · SMT Threads ${core.threads.join(' / ')}`,
                      registers: [
                        { label: 'Effective Clock', value: `${core.freqGhz.toFixed(2)} GHz`, mono: true },
                        { label: 'Core Utilization', value: `${core.loadPct}%`, mono: true },
                        { label: 'Core VID', value: `${core.voltageV.toFixed(3)} V`, mono: true },
                        { label: 'Core Temp', value: `${core.tempC.toFixed(1)} °C`, mono: true },
                        {
                          label: 'APIC IDs',
                          value: `${core.threads[0]} (0x${(core.id * 2).toString(16).padStart(2, '0')}), ${core.threads[1]}`,
                          mono: true,
                        },
                      ],
                    })
                  }
                  className="bg-surface-container-lowest p-1 rounded text-center sc-chip cursor-pointer relative"
                >
                  <span className="font-mono-tech text-[9px] text-outline block">{core.label}</span>
                  <div className="h-8 bg-surface-container-highest rounded overflow-hidden flex flex-col-reverse my-0.5">
                    <motion.div
                      animate={{ height: `${core.loadPct}%` }}
                      transition={SPRING_BAR}
                      className={`w-full gauge-shimmer ${
                        isCCD0 ? 'bg-primary-container' : 'bg-tertiary-container'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-mono-tech text-[10px] font-semibold block ${
                      isCCD0 ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {core.freqGhz.toFixed(1)}G
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2.5 mt-2.5 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 text-outline font-mono-tech text-[10px]">
        <span>Instruction Sets: {cpu.instructionSets.join(', ')}</span>
        <span className="text-tertiary font-semibold">
          Package Power: {cpu.packagePowerW.toFixed(1)}W / {cpu.tdpWatts}W
        </span>
      </div>
    </motion.div>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { MonitorPlay } from 'lucide-react';
import { HardwareProfile, InspectedComponent } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY, SPRING_BAR } from '../utils/motion';

interface GpuPanelProps {
  gpu: HardwareProfile['gpu'];
  onInspect: (item: InspectedComponent) => void;
  onExpandView?: () => void;
}

export const GpuPanel: React.FC<GpuPanelProps> = ({ gpu, onInspect, onExpandView }) => {
  const clockPct = (gpu.engineClockMhz / gpu.boostClockMhz) * 100;
  const powerPct = (gpu.powerDrawW / gpu.tgpWatts) * 100;
  const thermalPct = Math.min(100, Math.max(12, (gpu.coreTempC / 90) * 100));

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={4}
      whileHover={{ y: -2 }}
      transition={SPRING_SNAPPY}
      className="xl:col-span-12 bg-surface-container-low rounded p-3.5 shadow-md sc-card"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
        <div className="flex items-center gap-2 min-w-0">
          <MonitorPlay className="w-4 h-4 text-primary shrink-0" />
          <button
            type="button"
            onClick={onExpandView}
            className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider hover:underline cursor-pointer truncate"
          >
            Discrete GPU &amp; Compute Accelerator
          </button>
          <span className="bg-surface-container-high text-primary-container font-mono-tech text-[9px] px-1.5 py-0.5 rounded font-semibold whitespace-nowrap">
            {gpu.archBadge}
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono-tech text-[10px]">
          <span className="text-outline">{gpu.pcieLink}</span>
          <span className="text-outline-variant">|</span>
          <span className="text-tertiary font-semibold">{gpu.driverVersion}</span>
        </div>
      </div>

      {/* 3-Part Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left: GPU Model & Silicon Identifiers */}
        <div className="lg:col-span-4 p-3 bg-surface-container rounded flex flex-col justify-between border border-outline-variant/20">
          <div>
            <span className="font-mono-tech text-[10px] text-outline block mb-1">
              {gpu.vendorLine}
            </span>
            <span className="font-display text-[26px] leading-tight text-on-surface font-bold tracking-tight block">
              {gpu.name}
            </span>
            <span className="font-mono-tech text-[11px] text-primary font-semibold block mt-1">
              {gpu.vramSummary}
            </span>
            <p className="text-[12px] leading-relaxed text-on-surface-variant mt-2.5">
              {gpu.description}
            </p>
          </div>

          <div className="mt-4 pt-2 border-t border-outline-variant/20 flex items-center justify-between text-outline font-mono-tech text-[10px]">
            <span>{gpu.apiSupport}</span>
            <span className="text-tertiary font-bold">{gpu.bandwidthLabel}</span>
          </div>
        </div>

        {/* Center: GPU Core & Shader Matrix */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-2">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'CUDA Shader Array',
                category: 'GPU Streaming Multiprocessors',
                subtitle: gpu.name,
                registers: [
                  { label: 'FP32 CUDA Cores', value: gpu.cudaCores, mono: true },
                  { label: 'SM Cluster Count', value: gpu.smEngines, mono: true },
                  { label: 'L2 Cache Size', value: '73,728 KB', mono: true },
                  { label: 'Architecture', value: gpu.archBadge },
                ],
              })
            }
            className="p-3 bg-surface-container-lowest rounded flex flex-col justify-between sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase">CUDA Cores</span>
            <span className="font-display text-[20px] text-primary font-bold font-mono-tech my-1">
              {gpu.cudaCores}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant">{gpu.smEngines}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Tensor Matrix Accelerators',
                category: 'AI Inference Pipeline',
                subtitle: gpu.name,
                registers: [
                  { label: 'Tensor Cores', value: gpu.tensorCores, mono: true },
                  { label: 'Generation', value: gpu.tensorGen },
                  { label: 'FP8 Sparse Peak', value: '1,321 TFLOPS', mono: true },
                  { label: 'CUDA Compute Cap.', value: '8.9 (Ada)', mono: true },
                ],
              })
            }
            className="p-3 bg-surface-container-lowest rounded flex flex-col justify-between sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase">Tensor Cores</span>
            <span className="font-display text-[20px] text-tertiary font-bold font-mono-tech my-1">
              {gpu.tensorCores}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant">{gpu.tensorGen}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Hardware Ray Tracing Pipeline',
                category: 'RT Core Subsystem',
                subtitle: gpu.name,
                registers: [
                  { label: 'RT Cores', value: gpu.rtCores, mono: true },
                  { label: 'Generation', value: gpu.rtGen },
                  { label: 'BVH Traversal', value: 'Displaced Micro-Mesh + OMM' },
                ],
              })
            }
            className="p-3 bg-surface-container-lowest rounded flex flex-col justify-between sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase">RT Cores</span>
            <span className="font-display text-[20px] text-secondary font-bold font-mono-tech my-1">
              {gpu.rtCores}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant">{gpu.rtGen}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'GDDR6X Memory Subsystem',
                category: 'VRAM Bus Controller',
                subtitle: gpu.vramSummary,
                registers: [
                  { label: 'Effective Rate', value: gpu.memClockGbps, mono: true },
                  { label: 'Base Clock', value: gpu.memClockActual, mono: true },
                  { label: 'Bandwidth', value: gpu.bandwidthLabel, mono: true },
                  {
                    label: 'Allocated VRAM',
                    value: `${gpu.vramAllocatedGb.toFixed(1)} / ${gpu.vramTotalGb.toFixed(1)} GB`,
                    mono: true,
                  },
                ],
              })
            }
            className="p-3 bg-surface-container-lowest rounded flex flex-col justify-between sc-chip cursor-pointer text-left"
          >
            <span className="font-mono-tech text-[9px] text-outline uppercase">Memory Clock</span>
            <span className="font-display text-[20px] text-primary-fixed font-bold font-mono-tech my-1">
              {gpu.memClockGbps}
            </span>
            <span className="font-mono-tech text-[10px] text-on-surface-variant">{gpu.memClockActual}</span>
          </motion.button>
        </div>

        {/* Right: GPU Realtime Telemetry Cluster */}
        <div className="lg:col-span-4 p-3 bg-surface-container rounded flex flex-col justify-between border border-outline-variant/20">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-tech text-[11px] text-on-surface uppercase font-bold tracking-wider">
              Engine Sensors
            </span>
            <span className="bg-surface-container-highest px-2 py-0.5 rounded font-mono-tech text-[9px] text-tertiary">
              {gpu.fanRpmLabel}
            </span>
          </div>

          <div className="space-y-2.5">
            <div>
              <div className="flex items-center justify-between font-mono-tech text-[10px] mb-1">
                <span className="text-outline">
                  Engine Clock: <strong className="text-primary">{gpu.engineClockMhz.toLocaleString()} MHz</strong> /{' '}
                  {gpu.boostClockMhz.toLocaleString()} MHz Boost
                </span>
                <span className="text-primary font-semibold">{clockPct.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-surface-container-lowest rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, clockPct)}%` }}
                  transition={SPRING_BAR}
                  className="bg-primary-container h-full gauge-shimmer"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono-tech text-[10px] mb-1">
                <span className="text-outline">
                  Thermal: Core <strong className="text-tertiary">{gpu.coreTempC.toFixed(1)}°C</strong> · Hotspot{' '}
                  {gpu.hotspotTempC.toFixed(1)}°C
                </span>
                <span className="text-tertiary font-semibold">Nominal</span>
              </div>
              <div className="h-2 bg-surface-container-lowest rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${thermalPct}%` }}
                  transition={SPRING_BAR}
                  className="bg-tertiary-container h-full gauge-shimmer"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono-tech text-[10px] mb-1">
                <span className="text-outline">
                  Power Draw: <strong className="text-primary">{gpu.powerDrawW}W</strong> / {gpu.tgpWatts}W TGP
                </span>
                <span className="text-on-surface-variant">{powerPct.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-surface-container-lowest rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, powerPct)}%` }}
                  transition={SPRING_BAR}
                  className="bg-secondary-container h-full gauge-shimmer"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[10px] text-outline pt-2 mt-2 border-t border-outline-variant/20">
            <span>
              VRAM Allocated: {gpu.vramAllocatedGb.toFixed(1)} GB / {gpu.vramTotalGb.toFixed(1)} GB
            </span>
            <span className="text-tertiary">V-BIOS: {gpu.vbios}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

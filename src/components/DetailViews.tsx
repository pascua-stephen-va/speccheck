import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Cpu,
  HardDrive,
  MemoryStick,
  MonitorPlay,
  Network,
  Pause,
  Play,
  Zap,
} from 'lucide-react';
import { HardwareProfile, InspectedComponent, SensorRail } from '../types/hardware';
import { CpuPanel } from './CpuPanel';
import { MemoryPanel } from './MemoryPanel';
import { GpuPanel } from './GpuPanel';
import { StoragePanel } from './StoragePanel';
import { NetworkPanel } from './NetworkPanel';
import { panelVariants, SPRING_SNAPPY, SPRING_BAR } from '../utils/motion';

interface DetailProps {
  profile: HardwareProfile;
  onInspect: (item: InspectedComponent) => void;
  onToast: (msg: string) => void;
}

export const ProcessorSiliconView: React.FC<DetailProps> = ({ profile, onInspect }) => {
  const { cpu } = profile;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <CpuPanel cpu={cpu} onInspect={onInspect} />

        <motion.div
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          custom={3}
          whileHover={{ y: -2 }}
          transition={SPRING_SNAPPY}
          className="xl:col-span-5 bg-surface-container-low rounded p-4 shadow-md sc-card"
        >
          <div className="flex items-center justify-between pb-2 mb-3 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary" />
              <span className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider">
                CPUID &amp; Microarchitecture
              </span>
            </div>
            <span className="font-mono-tech text-[10px] text-tertiary font-semibold">
              {cpu.socket}
            </span>
          </div>

          <div className="space-y-2 font-mono-tech text-[11px]">
            <div className="p-2.5 bg-surface-container rounded flex justify-between gap-2">
              <span className="text-outline">CPUID Signature</span>
              <span className="text-on-surface font-semibold text-right">{cpu.cpuidSignature}</span>
            </div>
            <div className="p-2.5 bg-surface-container rounded flex justify-between gap-2">
              <span className="text-outline">Total On-Die Cache</span>
              <span className="text-primary font-bold">{cpu.totalCacheMb} MB Unified</span>
            </div>
            <div className="p-2.5 bg-surface-container rounded flex justify-between gap-2">
              <span className="text-outline">Package TDP / PPT</span>
              <span className="text-tertiary font-semibold">
                {cpu.packagePowerW.toFixed(1)}W / {cpu.tdpWatts}W Spec
              </span>
            </div>
          </div>

          <div className="mt-4">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-outline block mb-2">
              Cache Latency &amp; Associativity
            </span>
            <div className="space-y-2">
              {cpu.caches.map((c) => (
                <motion.div
                  key={c.level}
                  whileHover={{ y: -1.5 }}
                  transition={SPRING_SNAPPY}
                  className="p-2.5 bg-surface-container-lowest rounded border border-outline-variant/20 font-mono-tech text-[10px] sc-chip"
                >
                  <div className="flex justify-between font-bold">
                    <span className="text-primary">{c.label}</span>
                    <span className="text-on-surface">{c.size}</span>
                  </div>
                  <div className="flex justify-between text-outline mt-1">
                    <span>{c.associativity}</span>
                    <span className="text-tertiary">{c.latencyNs}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Per-Core Telemetry Table */}
      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        custom={4}
        className="bg-surface-container-lowest rounded p-4 shadow-md sc-card"
      >
        <h3 className="font-display text-[16px] font-bold text-on-surface mb-3">
          Per-Core Frequency, Voltage &amp; Thermal Register Matrix
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono-tech text-[11px]">
            <thead>
              <tr className="bg-surface-container-high text-outline text-[10px] uppercase">
                <th className="py-2 px-3 rounded-l">Core</th>
                <th className="py-2 px-3">Die Cluster</th>
                <th className="py-2 px-3">SMT Threads</th>
                <th className="py-2 px-3">Effective Clock</th>
                <th className="py-2 px-3">Utilization</th>
                <th className="py-2 px-3">Core VID</th>
                <th className="py-2 px-3 text-right rounded-r">Junction Temp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20">
              {cpu.cores.map((core) => (
                <tr key={core.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-2 px-3 font-bold text-primary">{core.label}</td>
                  <td className="py-2 px-3 text-outline">{core.ccd}</td>
                  <td className="py-2 px-3 text-on-surface-variant">{core.threads.join(', ')}</td>
                  <td className="py-2 px-3 text-primary font-semibold">{core.freqGhz.toFixed(2)} GHz</td>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-surface-container-highest rounded overflow-hidden">
                        <motion.div
                          animate={{ width: `${core.loadPct}%` }}
                          transition={SPRING_BAR}
                          className={`h-full ${
                            core.ccd === 'CCD0' ? 'bg-primary-container' : 'bg-tertiary-container'
                          }`}
                        />
                      </div>
                      <span>{core.loadPct}%</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 text-secondary">{core.voltageV.toFixed(3)} V</td>
                  <td className="py-2 px-3 text-right text-tertiary">{core.tempC.toFixed(1)} °C</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export const MemoryArchitectureView: React.FC<DetailProps> = ({ profile, onInspect, onToast }) => {
  const [benchResult, setBenchResult] = useState<{ readGb: number; writeGb: number; latencyNs: number }>({
    readGb: 86.4,
    writeGb: 81.2,
    latencyNs: 62.4,
  });
  const [running, setRunning] = useState(false);

  const runMemBench = () => {
    setRunning(true);
    onToast('Executing DDR5 multi-channel bandwidth & latency probe...');
    setTimeout(() => {
      setBenchResult({
        readGb: Number((84 + Math.random() * 5.2).toFixed(1)),
        writeGb: Number((79 + Math.random() * 4.8).toFixed(1)),
        latencyNs: Number((60.8 + Math.random() * 3.1).toFixed(1)),
      });
      setRunning(false);
      onToast('Memory bandwidth sweep completed.');
    }, 850);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <MemoryPanel memory={profile.memory} onInspect={onInspect} />

      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        custom={4}
        whileHover={{ y: -2 }}
        transition={SPRING_SNAPPY}
        className="xl:col-span-7 bg-surface-container-low rounded p-4 shadow-md sc-card flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between pb-2 mb-3 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
            <div className="flex items-center gap-2">
              <MemoryStick className="w-4 h-4 text-secondary" />
              <span className="font-mono-tech text-[12px] text-secondary uppercase font-bold tracking-wider">
                SPD Timing Registers &amp; Bandwidth Probe
              </span>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_SNAPPY}
              onClick={runMemBench}
              disabled={running}
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-primary-container text-on-primary-container font-mono-tech text-[10px] font-bold uppercase cursor-pointer disabled:opacity-75"
            >
              <Zap className="w-3 h-3" />
              <span>{running ? 'Benchmarking...' : 'Run Bandwidth Check'}</span>
            </motion.button>
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <motion.div
              whileHover={{ y: -2 }}
              transition={SPRING_SNAPPY}
              className="p-3 bg-surface-container-lowest rounded border border-outline-variant/20 sc-chip"
            >
              <span className="font-mono-tech text-[9px] text-outline uppercase block">
                Sequential Read
              </span>
              <span className="font-display text-[22px] font-bold text-primary font-mono-tech">
                {benchResult.readGb} GB/s
              </span>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              transition={SPRING_SNAPPY}
              className="p-3 bg-surface-container-lowest rounded border border-outline-variant/20 sc-chip"
            >
              <span className="font-mono-tech text-[9px] text-outline uppercase block">
                Sequential Write
              </span>
              <span className="font-display text-[22px] font-bold text-secondary font-mono-tech">
                {benchResult.writeGb} GB/s
              </span>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              transition={SPRING_SNAPPY}
              className="p-3 bg-surface-container-lowest rounded border border-outline-variant/20 sc-chip"
            >
              <span className="font-mono-tech text-[9px] text-outline uppercase block">
                DRAM Latency
              </span>
              <span className="font-display text-[22px] font-bold text-tertiary font-mono-tech">
                {benchResult.latencyNs} ns
              </span>
            </motion.div>
          </div>

          <h4 className="font-mono-tech text-[10px] uppercase tracking-wider text-outline mb-2">
            Active IMC Primary &amp; Secondary Timings
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono-tech text-[11px]">
            {[
              ['CAS Latency (tCL)', '30T'],
              ['RAS to CAS Read (tRCDRD)', '38T'],
              ['Row Precharge (tRP)', '38T'],
              ['Active to Precharge (tRAS)', '96T'],
              ['Row Cycle Time (tRC)', '134T'],
              ['Refresh Cycle (tRFC)', `${profile.memory.trfcCycles}T`],
              ['Command Rate', profile.memory.commandRate],
              ['FCLK / UCLK Ratio', '1:1 (2000:3000)'],
            ].map(([k, v]) => (
              <motion.div
                key={k}
                whileHover={{ y: -1.5 }}
                transition={SPRING_SNAPPY}
                className="p-2.5 bg-surface-container rounded sc-chip"
              >
                <span className="text-[9px] text-outline block">{k}</span>
                <span className="text-on-surface font-bold mt-0.5 block">{v}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-outline-variant/20 font-mono-tech text-[10px] text-outline flex justify-between">
          <span>PMIC Supply: {profile.memory.vddVoltage} VDD / VDDQ</span>
          <span className="text-tertiary">On-Die ECC Scrubbing: Active</span>
        </div>
      </motion.div>
    </div>
  );
};

export const NvmeStorageView: React.FC<DetailProps> = ({ profile, onInspect, onToast }) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <StoragePanel storage={profile.storage} onInspect={onInspect} />

      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        custom={6}
        whileHover={{ y: -2 }}
        transition={SPRING_SNAPPY}
        className="xl:col-span-6 bg-surface-container-low rounded p-4 shadow-md sc-card"
      >
        <div className="flex items-center justify-between pb-2 mb-3 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-primary" />
            <span className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider">
              S.M.A.R.T. Wear &amp; Controller Telemetry
            </span>
          </div>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.95 }}
            transition={SPRING_SNAPPY}
            onClick={() => onToast('S.M.A.R.T. health self-test passed on all 3 storage endpoints.')}
            className="px-2.5 py-1 rounded bg-surface-container-high hover:bg-surface-bright font-mono-tech text-[10px] text-on-surface cursor-pointer"
          >
            Run SMART Poll
          </motion.button>
        </div>

        <div className="space-y-3">
          {profile.storage.drives.map((d) => (
            <motion.div
              key={d.id}
              whileHover={{ y: -1.5 }}
              transition={SPRING_SNAPPY}
              className="p-3 bg-surface-container rounded border border-outline-variant/20 font-mono-tech text-[11px] sc-chip"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-on-surface">{d.name}</span>
                <span className="text-tertiary font-bold">{d.healthLabel}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
                <div>
                  <span className="text-outline block">Slot</span>
                  <span className="text-on-surface">{d.pcieSlot}</span>
                </div>
                <div>
                  <span className="text-outline block">Firmware</span>
                  <span className="text-primary">{d.firmware}</span>
                </div>
                <div>
                  <span className="text-outline block">Endurance</span>
                  <span className="text-on-surface">{d.tbwUsed}</span>
                </div>
                <div>
                  <span className="text-outline block">Power-On Hours</span>
                  <span className="text-on-surface">{d.powerOnHours.toLocaleString()} h</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export const NetworkConnectivityView: React.FC<DetailProps> = ({ profile, onInspect, onToast }) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <NetworkPanel network={profile.network} onInspect={onInspect} />

      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        custom={7}
        whileHover={{ y: -2 }}
        transition={SPRING_SNAPPY}
        className="xl:col-span-6 bg-surface-container-low rounded p-4 shadow-md sc-card flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between pb-2 mb-3 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
            <div className="flex items-center gap-2">
              <Network className="w-4 h-4 text-tertiary" />
              <span className="font-mono-tech text-[12px] text-tertiary uppercase font-bold tracking-wider">
                Interface Throughput &amp; Paired PAN Devices
              </span>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_SNAPPY}
              onClick={() => onToast('Gateway ICMP echo: 0.3ms (10GbE) / 1.4ms (Wi-Fi 7 MLO)')}
              className="px-2.5 py-1 rounded bg-surface-container-high hover:bg-surface-bright font-mono-tech text-[10px] text-on-surface cursor-pointer"
            >
              Ping Gateway
            </motion.button>
          </div>

          <div className="space-y-2.5 mb-4">
            {profile.network.adapters.map((a) => (
              <motion.div
                key={a.id}
                whileHover={{ y: -1.5 }}
                transition={SPRING_SNAPPY}
                className="p-3 bg-surface-container rounded border border-outline-variant/20 font-mono-tech text-[11px] sc-chip"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-on-surface">{a.name}</span>
                  <span className="text-primary font-semibold">{a.latencyMs.toFixed(1)} ms RTT</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[10px]">
                  <div>
                    <span className="text-outline block">RX Stream</span>
                    <span className="text-tertiary font-bold">{a.rxMbps} Mbps</span>
                  </div>
                  <div>
                    <span className="text-outline block">TX Stream</span>
                    <span className="text-secondary font-bold">{a.txMbps} Mbps</span>
                  </div>
                  <div>
                    <span className="text-outline block">PCI Device</span>
                    <span className="text-on-surface truncate block">{a.pciId}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <h4 className="font-mono-tech text-[10px] uppercase tracking-wider text-outline mb-2">
            Paired Bluetooth 5.4 Peripherals
          </h4>
          <div className="space-y-1.5">
            {profile.network.pairedDevices.map((dev) => (
              <motion.div
                key={dev.name}
                whileHover={{ x: 2 }}
                transition={SPRING_SNAPPY}
                className="p-2 bg-surface-container-lowest rounded flex items-center justify-between font-mono-tech text-[10px] sc-chip"
              >
                <div>
                  <span className="text-on-surface font-semibold">{dev.name}</span>
                  <span className="text-outline ml-2">{dev.type}</span>
                </div>
                <span className="text-tertiary font-bold">Bat: {dev.battery}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const GraphicsComputeView: React.FC<DetailProps> = ({ profile, onInspect }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <GpuPanel gpu={profile.gpu} onInspect={onInspect} />
      </div>

      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        custom={5}
        className="bg-surface-container-low rounded p-4 shadow-md sc-card"
      >
        <div className="flex items-center gap-2 pb-2 mb-3 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
          <MonitorPlay className="w-4 h-4 text-primary" />
          <span className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider">
            Active Display Output Matrix
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono-tech text-[11px]">
          {profile.gpu.displays.map((d) => (
            <motion.div
              key={d.port}
              whileHover={{ y: -2 }}
              transition={SPRING_SNAPPY}
              className="p-3 bg-surface-container rounded border border-outline-variant/20 flex items-center justify-between sc-chip"
            >
              <div>
                <span className="text-primary font-bold block">{d.monitor}</span>
                <span className="text-outline text-[10px]">{d.port}</span>
              </div>
              <div className="text-right">
                <span className="text-on-surface font-semibold block">{d.resolution}</span>
                <span className="text-tertiary text-[10px]">{d.refresh}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / Math.max(1, values.length - 1)) * 100;
      const y = 26 - ((v - min) / span) * 22;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 100 28" className="w-full h-8 overflow-visible" aria-hidden="true">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

interface LiveSensorsProps {
  sensors: SensorRail[];
  isPaused: boolean;
  onTogglePause: () => void;
  samplingMs: number;
  onChangeSampling: (ms: number) => void;
}

export const LiveSensorsView: React.FC<LiveSensorsProps> = ({
  sensors,
  isPaused,
  onTogglePause,
  samplingMs,
  onChangeSampling,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | SensorRail['category']>('All');
  const filtered =
    categoryFilter === 'All' ? sensors : sensors.filter((s) => s.category === categoryFilter);

  const categories: ('All' | SensorRail['category'])[] = [
    'All',
    'Voltage',
    'Thermal',
    'Cooling',
    'Power',
  ];

  return (
    <div className="space-y-4">
      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        custom={2}
        className="bg-surface-container-low rounded p-3.5 shadow-md flex flex-wrap items-center justify-between gap-3 sc-card"
      >
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider">
            Live Hardware Sensor Rails
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategoryFilter(cat)}
                className={`relative px-2.5 py-1 rounded font-mono-tech text-[10px] transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'text-on-primary-container font-bold'
                    : 'text-outline hover:text-on-surface'
                }`}
              >
                {categoryFilter === cat && (
                  <motion.span
                    layoutId="sensor-category-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 bg-primary-container rounded -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-surface-container p-1 rounded">
            {[250, 500, 1000].map((ms) => (
              <motion.button
                key={ms}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => onChangeSampling(ms)}
                className={`px-2 py-1 rounded font-mono-tech text-[10px] transition-colors cursor-pointer ${
                  samplingMs === ms
                    ? 'bg-surface-container-highest text-primary font-bold'
                    : 'text-outline hover:text-on-surface'
                }`}
              >
                {ms}ms
              </motion.button>
            ))}
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.95 }}
            transition={SPRING_SNAPPY}
            onClick={onTogglePause}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-high text-on-surface font-mono-tech text-[10px] uppercase font-semibold cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-tertiary" /> : <Pause className="w-3.5 h-3.5 text-primary" />}
            <span>{isPaused ? 'Resume Poll' : 'Pause Poll'}</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {filtered.map((sensor, idx) => {
          const stroke =
            sensor.category === 'Thermal'
              ? '#34f885'
              : sensor.category === 'Voltage'
              ? '#b0c6ff'
              : sensor.category === 'Power'
              ? '#00dbe9'
              : '#7df4ff';
          return (
            <motion.div
              key={sensor.id}
              layout
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              custom={idx}
              whileHover={{ y: -2 }}
              transition={SPRING_SNAPPY}
              className="bg-surface-container-low rounded p-3.5 shadow-md sc-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono-tech text-[9px] uppercase text-outline">
                    {sensor.category}
                  </span>
                  <span className="font-mono-tech text-[9px] text-tertiary font-bold">
                    {sensor.status}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] font-semibold text-on-surface block truncate">
                  {sensor.name}
                </span>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-display text-[24px] font-bold text-primary font-mono-tech">
                    {sensor.unit === 'V'
                      ? sensor.value.toFixed(3)
                      : sensor.unit === '°C'
                      ? sensor.value.toFixed(1)
                      : Math.round(sensor.value).toLocaleString()}
                    <span className="text-[12px] text-outline ml-1">{sensor.unit}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] text-outline">
                    Nom: {sensor.nominal}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-outline-variant/20">
                <Sparkline values={sensor.history} color={stroke} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

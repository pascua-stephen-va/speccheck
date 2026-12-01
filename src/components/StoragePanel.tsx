import React from 'react';
import { motion } from 'motion/react';
import { HardDrive, Zap, Gauge, Database } from 'lucide-react';
import { HardwareProfile, InspectedComponent, StorageDrive } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY, SPRING_BAR } from '../utils/motion';

interface StoragePanelProps {
  storage: HardwareProfile['storage'];
  onInspect: (item: InspectedComponent) => void;
  onExpandView?: () => void;
}

function DriveIcon({ icon, accent }: { icon: StorageDrive['icon']; accent: StorageDrive['accent'] }) {
  const colorClass =
    accent === 'primary'
      ? 'text-primary'
      : accent === 'secondary'
      ? 'text-secondary'
      : 'text-outline';

  if (icon === 'bolt') return <Zap className={`w-4 h-4 ${colorClass}`} />;
  if (icon === 'speed') return <Gauge className={`w-4 h-4 ${colorClass}`} />;
  return <Database className={`w-4 h-4 ${colorClass}`} />;
}

export const StoragePanel: React.FC<StoragePanelProps> = ({ storage, onInspect, onExpandView }) => {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={5}
      whileHover={{ y: -2 }}
      transition={SPRING_SNAPPY}
      className="xl:col-span-6 bg-surface-container-low rounded p-3.5 shadow-md flex flex-col justify-between sc-card"
    >
      <div>
        <div className="flex items-center justify-between pb-2 mb-2.5 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
          <div className="flex items-center gap-2 min-w-0">
            <HardDrive className="w-4 h-4 text-primary shrink-0" />
            <button
              type="button"
              onClick={onExpandView}
              className="font-mono-tech text-[12px] text-primary uppercase font-bold tracking-wider hover:underline cursor-pointer truncate"
            >
              Non-Volatile Storage (NVMe / SATA)
            </button>
          </div>
          <span className="font-mono-tech text-[9px] text-tertiary font-semibold badge-glow-green px-1.5 py-0.5 rounded whitespace-nowrap">
            {storage.summaryBadge}
          </span>
        </div>

        <div className="space-y-2.5">
          {storage.drives.map((drive) => {
            const usedPct = (drive.usedGb / drive.totalGb) * 100;
            const freeGb = drive.totalGb - drive.usedGb;
            const barClass =
              drive.accent === 'primary'
                ? 'bg-primary-container'
                : drive.accent === 'secondary'
                ? 'bg-secondary-container'
                : 'bg-tertiary-container';

            const tagClass =
              drive.accent === 'primary'
                ? 'bg-primary/10 text-primary'
                : drive.accent === 'secondary'
                ? 'bg-secondary-container/20 text-secondary'
                : 'bg-surface-container-high text-on-surface-variant';

            return (
              <motion.button
                key={drive.id}
                type="button"
                whileHover={{ y: -1.5, scale: 1.008 }}
                whileTap={{ scale: 0.985 }}
                transition={SPRING_SNAPPY}
                onClick={() =>
                  onInspect({
                    title: drive.name,
                    category: `S.M.A.R.T. & Bus Telemetry · ${drive.volumeTag}`,
                    subtitle: drive.interfaceBus,
                    registers: [
                      { label: 'PCIe / Controller Slot', value: drive.pcieSlot },
                      { label: 'Firmware Revision', value: drive.firmware, mono: true },
                      { label: 'Serial Number', value: drive.serial, mono: true },
                      { label: 'Health / Wear', value: `${drive.healthLabel} (${drive.tbwUsed})`, mono: true },
                      { label: 'Power-On Hours', value: `${drive.powerOnHours.toLocaleString()} hrs`, mono: true },
                      { label: 'Temperature', value: `${drive.tempC.toFixed(1)} °C`, mono: true },
                    ],
                  })
                }
                className="w-full p-3 bg-surface-container rounded sc-chip cursor-pointer text-left block"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center shrink-0">
                      <DriveIcon icon={drive.icon} accent={drive.accent} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-tech text-[11px] text-on-surface font-bold truncate">
                          {drive.name}
                        </span>
                        <span className={`${tagClass} px-1.5 py-0.5 rounded font-mono-tech text-[9px] font-semibold`}>
                          {drive.volumeTag}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[10px] text-outline mt-0.5 truncate">
                        {drive.interfaceBus}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono-tech text-[10px] text-tertiary font-bold block">
                      {drive.healthLabel}
                    </span>
                    <span className="font-mono-tech text-[10px] text-outline">
                      SMART: {drive.tempC.toFixed(1)}°C
                    </span>
                  </div>
                </div>

                <div className="mt-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1 font-mono-tech text-[10px] mb-1 text-on-surface-variant">
                    {drive.icon === 'storage' ? (
                      <span>{drive.tbwUsed} · CMR Technology</span>
                    ) : (
                      <span>
                        Read:{' '}
                        <strong className={drive.accent === 'primary' ? 'text-primary' : 'text-secondary'}>
                          {drive.readSpeed}
                        </strong>{' '}
                        · Write:{' '}
                        <strong className={drive.accent === 'primary' ? 'text-primary' : 'text-secondary'}>
                          {drive.writeSpeed}
                        </strong>
                      </span>
                    )}
                    <span>
                      {drive.usedGb.toLocaleString()} GB Used / {freeGb.toLocaleString()} GB Free
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-lowest h-2 rounded overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${usedPct}%` }}
                      transition={SPRING_BAR}
                      className={`${barClass} h-full gauge-shimmer`}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="pt-2.5 mt-2.5 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 text-outline font-mono-tech text-[10px]">
        <span>{storage.trimStatus}</span>
        <span className="text-on-surface">{storage.directStorage}</span>
      </div>
    </motion.div>
  );
};

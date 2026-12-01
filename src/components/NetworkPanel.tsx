import React from 'react';
import { motion } from 'motion/react';
import { Wifi, Radio, Network, Bluetooth } from 'lucide-react';
import { HardwareProfile, InspectedComponent } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY } from '../utils/motion';

interface NetworkPanelProps {
  network: HardwareProfile['network'];
  onInspect: (item: InspectedComponent) => void;
  onExpandView?: () => void;
}

export const NetworkPanel: React.FC<NetworkPanelProps> = ({ network, onInspect, onExpandView }) => {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={6}
      whileHover={{ y: -2 }}
      transition={SPRING_SNAPPY}
      className="xl:col-span-6 bg-surface-container-low rounded p-3.5 shadow-md flex flex-col justify-between sc-card"
    >
      <div>
        <div className="flex items-center justify-between pb-2 mb-2.5 bg-surface-container-lowest/70 px-2.5 py-1.5 rounded">
          <div className="flex items-center gap-2 min-w-0">
            <Wifi className="w-4 h-4 text-tertiary shrink-0" />
            <button
              type="button"
              onClick={onExpandView}
              className="font-mono-tech text-[12px] text-tertiary uppercase font-bold tracking-wider hover:underline cursor-pointer truncate"
            >
              Network Adapters &amp; I/O Matrix
            </button>
          </div>
          <span className="font-mono-tech text-[9px] text-tertiary font-semibold badge-glow-green px-1.5 py-0.5 rounded whitespace-nowrap">
            {network.summaryBadge}
          </span>
        </div>

        <div className="space-y-2.5">
          {network.adapters.map((adapter) => {
            const isWlan = adapter.icon === 'wifi';
            return (
              <motion.button
                key={adapter.id}
                type="button"
                whileHover={{ y: -1.5, scale: 1.008 }}
                whileTap={{ scale: 0.985 }}
                transition={SPRING_SNAPPY}
                onClick={() =>
                  onInspect({
                    title: adapter.name,
                    category: `Network Interface · ${adapter.badge}`,
                    subtitle: adapter.description,
                    registers: [
                      { label: 'PCI Hardware ID', value: adapter.pciId, mono: true },
                      { label: 'Negotiated Link', value: adapter.linkSpeed, mono: true },
                      {
                        label: 'Throughput (RX / TX)',
                        value: `${adapter.rxMbps} Mbps / ${adapter.txMbps} Mbps`,
                        mono: true,
                      },
                      { label: 'Gateway Latency', value: `${adapter.latencyMs.toFixed(1)} ms`, mono: true },
                      ...adapter.fields.map((f) => ({ label: f.label, value: f.value, mono: f.mono })),
                    ],
                  })
                }
                className="w-full p-3 bg-surface-container rounded sc-chip cursor-pointer text-left block"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center shrink-0">
                      {isWlan ? (
                        <Radio className="w-4 h-4 text-tertiary" />
                      ) : (
                        <Network className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-tech text-[11px] text-on-surface font-bold truncate">
                          {adapter.name}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded font-mono-tech text-[9px] font-semibold ${
                            adapter.badgeTone === 'tertiary'
                              ? 'bg-tertiary-container/20 text-tertiary'
                              : 'bg-primary-container/20 text-primary'
                          }`}
                        >
                          {adapter.badge}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[10px] text-outline mt-0.5 truncate">
                        {adapter.description}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono-tech text-[10px] text-primary font-bold block">
                      {adapter.linkSpeed}
                    </span>
                    <span className="font-mono-tech text-[10px] text-tertiary">
                      {adapter.signalOrState}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5 bg-surface-container-lowest p-2 rounded font-mono-tech text-[10px] border border-outline-variant/15">
                  {adapter.fields.map((field) => (
                    <div key={field.label} className="min-w-0">
                      <span className="text-outline block text-[9px]">{field.label}</span>
                      <span
                        className={`font-bold truncate block ${
                          field.highlight ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {field.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.button>
            );
          })}

          {/* Bluetooth Controller */}
          <motion.button
            type="button"
            whileHover={{ y: -1.5, scale: 1.008 }}
            whileTap={{ scale: 0.985 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: network.bluetoothName,
                category: 'Wireless PAN & LE Audio',
                subtitle: network.bluetoothStatus,
                registers: network.pairedDevices.map((d) => ({
                  label: d.name,
                  value: `${d.type} · Battery ${d.battery}`,
                  mono: true,
                })),
              })
            }
            className="w-full p-2.5 bg-surface-container rounded flex items-center justify-between gap-2 font-mono-tech text-[10px] sc-chip cursor-pointer text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Bluetooth className="w-4 h-4 text-secondary shrink-0" />
              <span className="text-on-surface font-medium truncate">{network.bluetoothName}</span>
            </div>
            <span className="text-tertiary font-semibold shrink-0 whitespace-nowrap">
              {network.bluetoothStatus}
            </span>
          </motion.button>
        </div>
      </div>

      <div className="pt-2.5 mt-2.5 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 text-outline font-mono-tech text-[10px]">
        <span>{network.dnsInfo}</span>
        <span className="text-tertiary font-medium">{network.packetLoss}</span>
      </div>
    </motion.div>
  );
};

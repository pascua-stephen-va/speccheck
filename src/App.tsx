import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import {
  QUANTUM_WORKSTATION_PROFILE,
  TITAN_COMPUTE_NODE_PROFILE,
  detectBrowserHostProfile,
} from './data/profiles';
import {
  HardwareProfile,
  InspectedComponent,
  NavSection,
  ThemeMode,
} from './types/hardware';
import { exportJsonProfile, exportPngSnapshot } from './utils/exporters';
import { resolveIsDark } from './utils/theme';
import {
  SPRING_SNAPPY,
  EASE_OUT_EXPO,
} from './utils/motion';
import { Header } from './components/Header';
import { TopStatusBar } from './components/TopStatusBar';
import { IdentityBanner } from './components/IdentityBanner';
import { CpuPanel } from './components/CpuPanel';
import { MemoryPanel } from './components/MemoryPanel';
import { GpuPanel } from './components/GpuPanel';
import { StoragePanel } from './components/StoragePanel';
import { NetworkPanel } from './components/NetworkPanel';
import { CertificationSheet } from './components/CertificationSheet';
import { Footer } from './components/Footer';
import { InspectorModal } from './components/InspectorModal';
import {
  GraphicsComputeView,
  LiveSensorsView,
  MemoryArchitectureView,
  NetworkConnectivityView,
  NvmeStorageView,
  ProcessorSiliconView,
} from './components/DetailViews';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('system-overview');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );
  const [profile, setProfile] = useState<HardwareProfile>(QUANTUM_WORKSTATION_PROFILE);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastScanText, setLastScanText] = useState<string>('Last scan: Just now');
  const [isRescanning, setIsRescanning] = useState<boolean>(false);
  const [scanlineKey, setScanlineKey] = useState<number>(0);
  const [isSensorPaused, setIsSensorPaused] = useState<boolean>(false);
  const [samplingMs, setSamplingMs] = useState<number>(1600);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [inspectedItem, setInspectedItem] = useState<InspectedComponent | null>(null);

  const effectiveDark = resolveIsDark(themeMode, systemPrefersDark);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const htmlEl = document.documentElement;
    if (effectiveDark) {
      htmlEl.classList.add('dark');
    } else {
      htmlEl.classList.remove('dark');
    }
  }, [effectiveDark]);

  // Listen to OS color scheme changes in Auto mode
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Live Hardware Poller (micro-fluctuations across CPU, GPU, RAM, Sensors)
  useEffect(() => {
    if (isRescanning || isSensorPaused) return;

    const timer = setInterval(() => {
      setProfile((prev) => {
        const baseFreq =
          prev.id === 'titan-node-04' ? 4.95 : prev.id === 'browser-host' ? 3.85 : 4.82;
        const nextFreq = Number((baseFreq + (Math.random() * 0.22 - 0.08)).toFixed(2));
        const nextGpuPower = Math.max(
          45,
          Math.round(prev.gpu.powerDrawW + (Math.random() * 12 - 6))
        );

        const randomCoreIdx = Math.floor(Math.random() * prev.cpu.cores.length);
        const updatedCores = prev.cpu.cores.map((c, idx) => {
          if (idx !== randomCoreIdx) return c;
          const nextLoad = Math.min(95, Math.max(10, Math.round(Math.random() * 85)));
          const nextCoreFreq = Number((4.4 + (nextLoad / 100) * 1.1).toFixed(1));
          return {
            ...c,
            loadPct: nextLoad,
            freqGhz: nextCoreFreq,
            tempC: Number((44.5 + nextLoad * 0.08).toFixed(1)),
          };
        });

        const updatedSensors = prev.sensors.map((s) => {
          const delta =
            s.category === 'Voltage'
              ? (Math.random() - 0.5) * 0.008
              : s.category === 'Thermal'
              ? (Math.random() - 0.5) * 0.4
              : s.category === 'Power'
              ? (Math.random() - 0.5) * 8
              : (Math.random() - 0.5) * 24;
          const nextVal = Math.min(s.max, Math.max(s.min, s.value + delta));
          return {
            ...s,
            value: nextVal,
            history: [...s.history.slice(1), nextVal],
          };
        });

        return {
          ...prev,
          cpu: {
            ...prev.cpu,
            activeFreqGhz: nextFreq,
            cores: updatedCores,
          },
          gpu: {
            ...prev.gpu,
            powerDrawW: Math.min(prev.gpu.tgpWatts, nextGpuPower),
          },
          sensors: updatedSensors,
        };
      });
    }, samplingMs);

    return () => clearInterval(timer);
  }, [isRescanning, isSensorPaused, samplingMs]);

  const handleSetTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    showToast(`Switched theme mode to ${mode.toUpperCase()}`);
  };

  const handleRescan = () => {
    setIsRescanning(true);
    setScanlineKey((k) => k + 1);
    showToast('Initiating Direct-IO Sysfs Hardware Bus Sweep...');

    setTimeout(() => {
      setProfile((prev) => {
        const baseFreq = prev.id === 'titan-node-04' ? 4.98 : 4.85;
        return {
          ...prev,
          cpu: {
            ...prev.cpu,
            activeFreqGhz: Number((baseFreq + Math.random() * 0.32).toFixed(2)),
            coreTempC: Number((47.2 + Math.random() * 3.6).toFixed(1)),
            coreVoltageV: Number((1.18 + Math.random() * 0.015).toFixed(3)),
            cores: prev.cpu.cores.map((c) => {
              const pct = Math.floor(15 + Math.random() * 75);
              return {
                ...c,
                loadPct: pct,
                freqGhz: Number((4.4 + (pct / 100) * 1.1).toFixed(1)),
              };
            }),
          },
        };
      });
      setLastScanText(`Last scan: ${new Date().toLocaleTimeString()}`);
      setIsRescanning(false);
      showToast('SpecCheck Telemetry Refreshed · specs.webvi.be');
    }, 900);
  };

  const handleExport = (type: 'print' | 'pdf' | 'png' | 'json') => {
    if (type === 'print') {
      window.print();
      return;
    }
    if (type === 'pdf') {
      showToast('Opening print-to-PDF specification layout...');
      setTimeout(() => window.print(), 250);
      return;
    }
    if (type === 'png') {
      exportPngSnapshot(profile, effectiveDark);
      showToast('SpecCheck diagnostic PNG snapshot downloaded.');
      return;
    }
    if (type === 'json') {
      exportJsonProfile(profile);
      showToast('Raw DMI / SMBIOS JSON payload downloaded.');
    }
  };

  const handleSwitchProfile = (id: string) => {
    if (id === 'quantum-x9') {
      setProfile(QUANTUM_WORKSTATION_PROFILE);
      showToast('Loaded profile: QUANTUM-WORKSTATION-X9');
    } else if (id === 'titan-node-04') {
      setProfile(TITAN_COMPUTE_NODE_PROFILE);
      showToast('Loaded profile: TITAN-COMPUTE-NODE-04');
    } else {
      setProfile(detectBrowserHostProfile());
      showToast('Probed local browser host hardware via Web APIs');
    }
    setScanlineKey((k) => k + 1);
  };

  const availableProfiles = useMemo(
    () => [
      {
        id: 'quantum-x9',
        label: 'QUANTUM-WORKSTATION-X9',
        subtitle: 'Ryzen 9 7950X · RTX 4090 · 64GB DDR5',
      },
      {
        id: 'titan-node-04',
        label: 'TITAN-COMPUTE-NODE-04',
        subtitle: 'Threadripper PRO 7975WX · RTX 6000 Ada',
      },
      {
        id: 'browser-host',
        label: 'LOCAL-WEB-HOST (Live Probe)',
        subtitle: 'Inspect this browser’s real CPU/GPU/RAM',
      },
    ],
    []
  );

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-on-surface antialiased flex flex-col">
        <Header
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          themeMode={themeMode}
          onSetTheme={handleSetTheme}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onExport={handleExport}
          profile={profile}
          availableProfiles={availableProfiles}
          onSwitchProfile={handleSwitchProfile}
        />

        {/* Framer Motion Radar Scanline Sweep */}
        <AnimatePresence>
          {scanlineKey > 0 && (
            <motion.div
              key={scanlineKey}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: 780, opacity: [0, 0.95, 0.85, 0] }}
              transition={{ duration: 0.95, ease: EASE_OUT_EXPO }}
              className="fixed top-28 left-0 right-0 h-[3px] pointer-events-none z-45"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.95), transparent)',
                boxShadow: '0 0 18px rgba(0, 240, 255, 0.9)',
              }}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        <main className="w-full pt-32 px-4 sm:px-6 flex-1 relative">
          <TopStatusBar
            profile={profile}
            lastScanText={lastScanText}
            isRescanning={isRescanning}
            onRescan={handleRescan}
            onPrint={() => window.print()}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
          />

          <IdentityBanner profile={profile} />

          <motion.div
            key={`${activeSection}-${profile.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
              {activeSection === 'system-overview' && (
                <>
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mb-4">
                    <CpuPanel
                      cpu={profile.cpu}
                      onInspect={setInspectedItem}
                      onExpandView={() => handleSelectSection('processor-silicon')}
                    />
                    <MemoryPanel
                      memory={profile.memory}
                      onInspect={setInspectedItem}
                      onExpandView={() => handleSelectSection('memory-architecture')}
                    />
                    <GpuPanel
                      gpu={profile.gpu}
                      onInspect={setInspectedItem}
                      onExpandView={() => handleSelectSection('graphics-compute')}
                    />
                    <StoragePanel
                      storage={profile.storage}
                      onInspect={setInspectedItem}
                      onExpandView={() => handleSelectSection('nvme-storage')}
                    />
                    <NetworkPanel
                      network={profile.network}
                      onInspect={setInspectedItem}
                      onExpandView={() => handleSelectSection('network-connectivity')}
                    />
                  </div>

                  <CertificationSheet
                    certification={profile.certification}
                    searchQuery={searchQuery}
                    onPrint={() => window.print()}
                    onNavigateSection={handleSelectSection}
                    onInspect={setInspectedItem}
                  />
                </>
              )}

              {activeSection === 'processor-silicon' && (
                <ProcessorSiliconView
                  profile={profile}
                  onInspect={setInspectedItem}
                  onToast={showToast}
                />
              )}

              {activeSection === 'memory-architecture' && (
                <MemoryArchitectureView
                  profile={profile}
                  onInspect={setInspectedItem}
                  onToast={showToast}
                />
              )}

              {activeSection === 'nvme-storage' && (
                <NvmeStorageView
                  profile={profile}
                  onInspect={setInspectedItem}
                  onToast={showToast}
                />
              )}

              {activeSection === 'network-connectivity' && (
                <NetworkConnectivityView
                  profile={profile}
                  onInspect={setInspectedItem}
                  onToast={showToast}
                />
              )}

              {activeSection === 'graphics-compute' && (
                <GraphicsComputeView
                  profile={profile}
                  onInspect={setInspectedItem}
                  onToast={showToast}
                />
              )}

              {activeSection === 'live-sensors' && (
                <LiveSensorsView
                  sensors={profile.sensors}
                  isPaused={isSensorPaused}
                  onTogglePause={() => {
                    setIsSensorPaused((p) => !p);
                    showToast(
                      isSensorPaused ? 'Live sensor polling resumed' : 'Live sensor polling paused'
                    );
                  }}
                  samplingMs={samplingMs}
                  onChangeSampling={(ms) => {
                    setSamplingMs(ms);
                    showToast(`Sensor sampling interval set to ${ms}ms`);
                  }}
                />
              )}
          </motion.div>
        </main>

        <Footer isDark={effectiveDark} samplingMs={samplingMs === 1600 ? 250 : samplingMs} />

        {/* Framer Motion Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={SPRING_SNAPPY}
              className="fixed bottom-6 right-6 z-50 bg-surface-container-highest text-primary px-4 py-3 rounded shadow-2xl border border-primary/35 flex items-center gap-2.5 no-print"
            >
              <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
              <span className="font-mono-tech text-[11px] font-semibold">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Low-Level Register / Component Inspector Modal */}
        <InspectorModal item={inspectedItem} onClose={() => setInspectedItem(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;

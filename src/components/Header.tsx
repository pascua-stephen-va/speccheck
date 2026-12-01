import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Monitor,
  Search,
  Sun,
  Moon,
  Download,
  ChevronDown,
  Printer,
  FileText,
  Image as ImageIcon,
  Braces,
  User,
  X,
  Check,
  Cpu,
} from 'lucide-react';
import { HardwareProfile, NavSection, ThemeMode } from '../types/hardware';
import { getNextThemeMode, getThemeMeta } from '../utils/theme';
import {
  SPRING_SNAPPY,
  SPRING_NAV_PILL,
  dropdownVariants,
  EASE_OUT_EXPO,
} from '../utils/motion';

interface HeaderProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  themeMode: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onExport: (type: 'print' | 'pdf' | 'png' | 'json') => void;
  profile: HardwareProfile;
  availableProfiles: { id: string; label: string; subtitle: string }[];
  onSwitchProfile: (id: string) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'system-overview', label: 'System Overview' },
  { id: 'processor-silicon', label: 'Processor & Silicon' },
  { id: 'memory-architecture', label: 'Memory Architecture' },
  { id: 'nvme-storage', label: 'NVMe & Storage' },
  { id: 'network-connectivity', label: 'Network & Connectivity' },
  { id: 'graphics-compute', label: 'Graphics & Compute' },
  { id: 'live-sensors', label: 'Live Sensors' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSelectSection,
  themeMode,
  onSetTheme,
  searchQuery,
  onSearchChange,
  onExport,
  profile,
  availableProfiles,
  onSwitchProfile,
}) => {
  const [exportOpen, setExportOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const themeMeta = getThemeMeta(themeMode);

  const handleCycleTheme = () => {
    onSetTheme(getNextThemeMode(themeMode));
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest/92 backdrop-blur-xl border-b border-outline-variant/25 shadow-[0_1px_10px_rgba(0,0,0,0.12)] dark:shadow-[0_1px_12px_rgba(0,0,0,0.45)]"
    >
      <div className="h-28 w-full px-4 sm:px-6 flex flex-col justify-between pt-2 pb-0">
        {/* Top Row */}
        <div className="flex items-center justify-between gap-4 w-full">
          {/* Left Identity Cluster */}
          <div className="flex items-center gap-4 min-w-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SNAPPY}
              onClick={() => {
                onSelectSection('system-overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded"
            >
              <motion.div
                whileHover={{ rotate: 12, scale: 1.08 }}
                transition={SPRING_SNAPPY}
                className="w-8 h-8 bg-primary-container rounded flex items-center justify-center text-on-primary-container shadow-[0_0_12px_rgba(0,240,255,0.35)] shrink-0"
              >
                <ShieldCheck className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </motion.div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-[19px] leading-tight tracking-tight text-primary font-bold uppercase">
                    SpecCheck
                  </span>
                  <span className="font-mono-tech text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary border border-primary/25 rounded font-semibold tracking-normal lowercase whitespace-nowrap">
                    specs.webvi.be
                  </span>
                </div>
                <span className="font-mono-tech text-[9px] leading-3 text-on-surface-variant uppercase tracking-wider truncate">
                  Hardware Diagnostics &amp; Profiler
                </span>
              </div>
            </motion.button>

            <div className="hidden xl:flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded border border-outline-variant/25">
              <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse badge-glow-green" />
              <span className="font-mono-tech text-[11px] text-tertiary font-semibold uppercase whitespace-nowrap">
                {profile.kernelVersion}
              </span>
              <span className="text-outline-variant font-mono-tech text-[10px]">//</span>
              <span className="font-mono-tech text-[10px] text-on-surface-variant uppercase whitespace-nowrap">
                Status: Online
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              onClick={() => setProfileMenuOpen((v) => !v)}
              title="Switch active hardware profile"
              className="hidden lg:flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded border border-outline-variant/25 hover:border-primary/40 cursor-pointer"
            >
              <Monitor className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span className="font-mono-tech text-[11px] text-on-surface font-medium whitespace-nowrap">
                {profile.rigTag}
              </span>
              <span className="text-outline-variant font-mono-tech text-[10px]">|</span>
              <span className="font-mono-tech text-[10px] text-on-surface-variant whitespace-nowrap">
                {profile.osShort}
              </span>
            </motion.button>
          </div>

          {/* Right Controls Cluster */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Search Input */}
            <div className="relative hidden md:flex items-center">
              <Search className="w-3.5 h-3.5 absolute left-2.5 text-outline pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter PID, registers, bus..."
                aria-label="Filter hardware specifications, PID, registers, or bus"
                className="bg-surface-container text-on-surface font-mono-tech text-[11px] pl-8 pr-7 py-1.5 rounded border border-outline-variant/30 w-44 lg:w-56 focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container placeholder:text-outline transition-[width] duration-200 focus:w-64"
              />
              <AnimatePresence>
                {searchQuery && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => onSearchChange('')}
                    aria-label="Clear filter"
                    className="absolute right-2 text-outline hover:text-on-surface cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Circular Theme Cycle Button (Dark: Moon | Light: Sun | Auto: Monitor) */}
            <motion.button
              type="button"
              onClick={handleCycleTheme}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              transition={SPRING_SNAPPY}
              aria-label={themeMeta.ariaLabel}
              title={`Theme: ${themeMeta.label} (Click for ${themeMeta.nextLabel})`}
              data-theme-mode={themeMode}
              className="relative w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 hover:border-primary/50 flex items-center justify-center shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container overflow-hidden"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={themeMode}
                  initial={{ opacity: 0, rotate: -45, scale: 0.65 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.65 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="flex items-center justify-center"
                >
                  {themeMode === 'dark' && (
                    <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
                  )}
                  {themeMode === 'light' && (
                    <Sun className="w-4 h-4 text-amber-500" aria-hidden="true" />
                  )}
                  {themeMode === 'auto' && (
                    <Monitor className="w-4 h-4 text-tertiary" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Export Spec Dropdown */}
            <div className="relative" ref={exportRef}>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                onClick={() => setExportOpen((v) => !v)}
                aria-expanded={exportOpen}
                aria-label="Export or print specifications"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-high hover:bg-surface-bright text-on-surface rounded font-mono-tech text-[11px] uppercase tracking-wide border border-outline-variant/30 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span className="hidden sm:inline">Export Spec</span>
                <motion.span
                  animate={{ rotate: exportOpen ? 180 : 0 }}
                  transition={SPRING_SNAPPY}
                  className="flex items-center"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {exportOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute right-0 mt-1.5 w-56 bg-surface-container-low rounded shadow-2xl py-1.5 flex flex-col z-50 border border-outline-variant/40 origin-top-right"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExport('print');
                      }}
                      className="flex items-center gap-2.5 px-3.5 py-2 hover:bg-surface-container-high text-on-surface font-mono-tech text-[11px] transition-colors text-left w-full cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-secondary" />
                      <span>Print Report</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExport('pdf');
                      }}
                      className="flex items-center gap-2.5 px-3.5 py-2 hover:bg-surface-container-high text-on-surface font-mono-tech text-[11px] transition-colors text-left w-full cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-error" />
                      <span>Save as PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExport('png');
                      }}
                      className="flex items-center gap-2.5 px-3.5 py-2 hover:bg-surface-container-high text-on-surface font-mono-tech text-[11px] transition-colors text-left w-full cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-tertiary" />
                      <span>Export Spec Image (PNG)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExport('json');
                      }}
                      className="flex items-center gap-2.5 px-3.5 py-2 hover:bg-surface-container-high text-on-surface font-mono-tech text-[11px] transition-colors text-left w-full cursor-pointer"
                    >
                      <Braces className="w-3.5 h-3.5 text-primary" />
                      <span>Export JSON Format</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Rig / User Profile Switcher */}
            <div className="relative" ref={profileRef}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_SNAPPY}
                onClick={() => setProfileMenuOpen((v) => !v)}
                aria-label="Switch hardware profile"
                title="Switch Hardware Profile"
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 cursor-pointer hover:shadow-[0_0_12px_rgba(0,240,255,0.45)]"
              >
                <User className="w-4 h-4 text-on-primary" />
              </motion.button>

              <AnimatePresence>
                {profileMenuOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute right-0 mt-1.5 w-72 bg-surface-container-low rounded shadow-2xl p-2 flex flex-col z-50 border border-outline-variant/40 origin-top-right"
                  >
                    <div className="px-2.5 py-1.5 border-b border-outline-variant/25 mb-1">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-outline block">
                        Target Hardware Profile
                      </span>
                    </div>
                    {availableProfiles.map((p) => {
                      const active = p.id === profile.id;
                      return (
                        <motion.button
                          key={p.id}
                          type="button"
                          whileHover={{ x: 2 }}
                          transition={SPRING_SNAPPY}
                          onClick={() => {
                            onSwitchProfile(p.id);
                            setProfileMenuOpen(false);
                          }}
                          className={`flex items-start justify-between gap-2 px-2.5 py-2 rounded text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-primary/15 text-primary'
                              : 'hover:bg-surface-container-high text-on-surface'
                          }`}
                        >
                          <div className="flex items-start gap-2 min-w-0">
                            <Cpu className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
                            <div className="min-w-0">
                              <span className="font-mono-tech text-[11px] font-semibold block truncate">
                                {p.label}
                              </span>
                              <span className="font-mono-tech text-[10px] text-outline block truncate">
                                {p.subtitle}
                              </span>
                            </div>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-tertiary shrink-0 mt-0.5" />}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Row with Framer Motion layoutId active indicator */}
        <nav
          aria-label="Diagnostic Subsystems"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar pt-1 pb-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectSection(item.id)}
                className={`relative px-3 py-1.5 whitespace-nowrap shrink-0 rounded font-mono-tech text-[11px] tracking-wide cursor-pointer ${
                  isActive
                    ? 'text-on-primary-container font-bold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-medium'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={SPRING_NAV_PILL}
                    className="absolute inset-0 bg-primary-container rounded shadow-[0_0_10px_rgba(0,240,255,0.35)] z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
};

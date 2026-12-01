import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BadgeCheck, ChevronDown, Printer } from 'lucide-react';
import { HardwareProfile, InspectedComponent, NavSection } from '../types/hardware';
import { panelVariants, SPRING_SNAPPY, EASE_OUT_EXPO } from '../utils/motion';

interface CertificationSheetProps {
  certification: HardwareProfile['certification'];
  searchQuery: string;
  onPrint: () => void;
  onNavigateSection: (section: NavSection) => void;
  onInspect: (item: InspectedComponent) => void;
}

export const CertificationSheet: React.FC<CertificationSheetProps> = ({
  certification,
  searchQuery,
  onPrint,
  onNavigateSection,
  onInspect,
}) => {
  const [showRegisters, setShowRegisters] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRows = normalizedQuery
    ? certification.rows.filter(
        (r) =>
          r.subsystem.toLowerCase().includes(normalizedQuery) ||
          r.specification.toLowerCase().includes(normalizedQuery) ||
          r.topology.toLowerCase().includes(normalizedQuery) ||
          r.thermalStatus.toLowerCase().includes(normalizedQuery) ||
          r.checkLabel.toLowerCase().includes(normalizedQuery)
      )
    : certification.rows;

  const toneClass = (tone: string) => {
    if (tone === 'primary') return 'text-primary';
    if (tone === 'secondary') return 'text-secondary';
    if (tone === 'tertiary') return 'text-tertiary';
    return 'text-outline';
  };

  const registersExpanded = showRegisters || normalizedQuery.length > 0;

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      custom={7}
      className="w-full bg-surface-container-lowest rounded p-4 sm:p-5 mb-4 shadow-xl print:p-0 print:bg-white print:text-black sc-card"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-outline-variant/25 mb-3.5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded bg-surface-container-high flex items-center justify-center text-primary print:text-black shrink-0">
            <BadgeCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-[19px] leading-tight text-on-surface print:text-black font-bold">
              Diagnostics Certification Sheet
            </h2>
            <span className="font-mono-tech text-[10px] text-outline block mt-0.5">
              SpecCheck Automated DMI Profiler Hash:{' '}
              <strong className="text-primary print:text-black">{certification.sha256Hash}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 no-print">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            aria-expanded={registersExpanded}
            onClick={() => setShowRegisters((v) => !v)}
            className="flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-bright text-on-surface px-3 py-1.5 rounded font-mono-tech text-[11px] border border-outline-variant/25 cursor-pointer whitespace-nowrap"
          >
            <motion.span
              animate={{ rotate: registersExpanded ? 180 : 0 }}
              transition={SPRING_SNAPPY}
              className="flex items-center"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.span>
            <span>{showRegisters ? 'Hide Low-Level Registers' : 'Show Low-Level Registers'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={onPrint}
            className="flex items-center gap-1.5 bg-primary text-on-primary px-3 py-1.5 rounded font-mono-tech text-[11px] font-bold uppercase shadow-[0_0_12px_rgba(0,240,255,0.3)] cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Sheet</span>
          </motion.button>
        </div>
      </div>

      {/* Specification Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono-tech text-[11px]">
          <thead>
            <tr className="bg-surface-container-high text-outline print:bg-gray-200 print:text-black text-[10px] uppercase">
              <th className="py-2 px-3 rounded-l">Subsystem</th>
              <th className="py-2 px-3">Component Specification</th>
              <th className="py-2 px-3">Topology / Identifier</th>
              <th className="py-2 px-3">Thermal / Status</th>
              <th className="py-2 px-3 text-right rounded-r">Diagnostic Check</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 text-on-surface print:divide-gray-300 print:text-black">
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 px-3 text-center text-outline">
                  No subsystem records match &ldquo;{searchQuery}&rdquo;. Clear the header filter to view all entries.
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <motion.tr
                  key={row.subsystem}
                  whileHover={{ x: 3 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => onNavigateSection(row.sectionLink)}
                  title={`Open ${row.subsystem} diagnostic view`}
                  className="hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <td className={`py-2.5 px-3 font-semibold ${toneClass(row.subsystemTone)} print:text-black`}>
                    {row.subsystem}
                  </td>
                  <td className="py-2.5 px-3">{row.specification}</td>
                  <td className="py-2.5 px-3 text-outline">{row.topology}</td>
                  <td className="py-2.5 px-3 text-tertiary">{row.thermalStatus}</td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="bg-tertiary-container/15 text-tertiary px-2 py-0.5 rounded text-[10px] font-bold badge-glow-green whitespace-nowrap">
                      {row.checkLabel}
                    </span>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Collapsible Low-Level Registers with Framer Motion height/opacity transition */}
      <AnimatePresence initial={false}>
        {registersExpanded && (
          <motion.div
            key="extended-registers"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden print:block"
          >
            <div className="mt-4 pt-4 border-t border-outline-variant/25">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono-tech text-[10px]">
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={SPRING_SNAPPY}
                  className="p-3 bg-surface-container rounded sc-chip"
                >
                  <span className="text-primary font-bold uppercase block mb-1.5">
                    DMI / SMBIOS Topology
                  </span>
                  <div className="text-outline space-y-1">
                    {certification.dmiTopology.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={SPRING_SNAPPY}
                  className="p-3 bg-surface-container rounded sc-chip"
                >
                  <span className="text-secondary font-bold uppercase block mb-1.5">
                    PCIe Bus Tree Allocation
                  </span>
                  <div className="text-outline space-y-1">
                    {certification.pcieTree.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={SPRING_SNAPPY}
                  className="p-3 bg-surface-container rounded sc-chip"
                >
                  <span className="text-tertiary font-bold uppercase block mb-1.5">
                    Security &amp; TPM Engine
                  </span>
                  <div className="text-outline space-y-1">
                    {certification.securityTpm.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report Footer & QR Verification Code */}
      <div className="mt-4 pt-4 border-t border-outline-variant/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              onInspect({
                title: 'Cryptographic Audit Verification',
                category: 'SpecCheck Certified Profile',
                subtitle: certification.profileIdentifier,
                registers: [
                  { label: 'SHA-256 Digest', value: certification.sha256Hash, mono: true },
                  { label: 'Certificate ID', value: certification.profileIdentifier, mono: true },
                  { label: 'Signed Timestamp', value: certification.generatedAtUtc, mono: true },
                  { label: 'Verification Authority', value: 'specs.webvi.be', mono: true },
                ],
              })
            }
            aria-label="Inspect cryptographic profile QR certificate"
            className="bg-white p-1 rounded cursor-pointer shadow-sm shrink-0"
          >
            <svg
              fill="none"
              height="48"
              viewBox="0 0 48 48"
              width="48"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect fill="white" height="48" width="48" />
              <rect fill="black" height="16" width="16" x="4" y="4" />
              <rect fill="white" height="10" width="10" x="7" y="7" />
              <rect fill="black" height="6" width="6" x="9" y="9" />
              <rect fill="black" height="16" width="16" x="28" y="4" />
              <rect fill="white" height="10" width="10" x="31" y="7" />
              <rect fill="black" height="6" width="6" x="33" y="9" />
              <rect fill="black" height="16" width="16" x="4" y="28" />
              <rect fill="white" height="10" width="10" x="7" y="31" />
              <rect fill="black" height="6" width="6" x="9" y="33" />
              <rect fill="black" height="4" width="4" x="24" y="24" />
              <rect fill="black" height="4" width="4" x="32" y="24" />
              <rect fill="black" height="4" width="4" x="40" y="24" />
              <rect fill="black" height="8" width="4" x="24" y="32" />
              <rect fill="black" height="4" width="8" x="36" y="32" />
              <rect fill="black" height="4" width="8" x="32" y="40" />
            </svg>
          </motion.button>

          <div className="flex flex-col font-mono-tech text-[10px]">
            <span className="text-on-surface font-semibold print:text-black">
              Certified Profile Identifier
            </span>
            <span className="text-outline">{certification.profileIdentifier}</span>
            <span className="text-tertiary">
              Cryptographic Integrity Confirmed via specs.webvi.be
            </span>
          </div>
        </div>

        <div className="sm:text-right font-mono-tech text-[10px] text-outline">
          <span>
            Generated: <strong className="text-on-surface print:text-black">{certification.generatedAtUtc}</strong>
          </span>
          <span className="block">{certification.editionLabel}</span>
        </div>
      </div>
    </motion.div>
  );
};

export type NavSection =
  | 'system-overview'
  | 'processor-silicon'
  | 'memory-architecture'
  | 'nvme-storage'
  | 'network-connectivity'
  | 'graphics-compute'
  | 'live-sensors';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface CoreTelemetry {
  id: number;
  label: string;
  ccd: 'CCD0' | 'CCD1';
  freqGhz: number;
  loadPct: number;
  tempC: number;
  voltageV: number;
  threads: [string, string];
}

export interface CacheLevel {
  level: string;
  label: string;
  size: string;
  associativity: string;
  latencyNs: string;
  accent: 'primary' | 'tertiary';
}

export interface DimmSlot {
  slot: string;
  capacityGb: number;
  spec: string;
  manufacturer: string;
  die: string;
  tempC: number;
  status: string;
  partNumber: string;
  voltageV: number;
  timings: string;
  serialHex: string;
}

export interface StorageDrive {
  id: string;
  name: string;
  volumeTag: string;
  interfaceBus: string;
  capacityLabel: string;
  healthLabel: string;
  healthPct: number;
  tempC: number;
  readSpeed: string;
  writeSpeed: string;
  usedGb: number;
  totalGb: number;
  accent: 'primary' | 'secondary' | 'tertiary';
  icon: 'bolt' | 'speed' | 'storage';
  firmware: string;
  serial: string;
  tbwUsed: string;
  powerOnHours: number;
  pcieSlot: string;
}

export interface NetworkAdapter {
  id: string;
  name: string;
  badge: string;
  description: string;
  linkSpeed: string;
  signalOrState: string;
  badgeTone: 'tertiary' | 'primary';
  icon: 'wifi' | 'lan';
  fields: {
    label: string;
    value: string;
    mono?: boolean;
    highlight?: boolean;
  }[];
  pciId: string;
  rxMbps: number;
  txMbps: number;
  latencyMs: number;
}

export interface AuditRow {
  subsystem: string;
  subsystemTone: 'primary' | 'secondary' | 'tertiary' | 'outline';
  specification: string;
  topology: string;
  thermalStatus: string;
  checkLabel: string;
  sectionLink: NavSection;
}

export interface SensorRail {
  id: string;
  name: string;
  category: 'Voltage' | 'Thermal' | 'Cooling' | 'Power';
  value: number;
  unit: string;
  min: number;
  max: number;
  nominal: string;
  status: 'NOMINAL' | 'ELEVATED';
  history: number[];
}

export interface HardwareProfile {
  id: string;
  rigTag: string;
  osShort: string;
  kernelVersion: string;
  kernelAgent: string;
  hostname: string;
  workstationTier: string;
  osFull: string;
  osBuild: string;
  motherboard: string;
  motherboardSpec: string;
  biosVersion: string;
  biosRelease: string;
  cpu: {
    brandBadge: string;
    socket: string;
    status: string;
    name: string;
    summary: string;
    activeFreqGhz: number;
    baseClockGhz: number;
    baseBusMhz: number;
    maxBoostGhz: number;
    coreTempC: number;
    tjMaxC: number;
    coreVoltageV: number;
    tdpWatts: number;
    packagePowerW: number;
    totalCacheMb: number;
    caches: CacheLevel[];
    cores: CoreTelemetry[];
    instructionSets: string[];
    cpuidSignature: string;
  };
  memory: {
    totalGb: number;
    typeLabel: string;
    profileBadge: string;
    kitName: string;
    partNumber: string;
    speedMhz: number;
    timings: string;
    vddVoltage: string;
    channelMode: string;
    usedGb: number;
    cachedStandbyGb: number;
    pagePoolMb: number;
    nonPagedMb: number;
    trfcCycles: number;
    commandRate: string;
    dimms: DimmSlot[];
  };
  gpu: {
    archBadge: string;
    pcieLink: string;
    driverVersion: string;
    vendorLine: string;
    name: string;
    vramSummary: string;
    description: string;
    apiSupport: string;
    bandwidthLabel: string;
    cudaCores: string;
    smEngines: string;
    tensorCores: string;
    tensorGen: string;
    rtCores: string;
    rtGen: string;
    memClockGbps: string;
    memClockActual: string;
    engineClockMhz: number;
    boostClockMhz: number;
    coreTempC: number;
    hotspotTempC: number;
    powerDrawW: number;
    tgpWatts: number;
    fanRpmLabel: string;
    vramAllocatedGb: number;
    vramTotalGb: number;
    vbios: string;
    displays: { port: string; monitor: string; resolution: string; refresh: string }[];
  };
  storage: {
    summaryBadge: string;
    drives: StorageDrive[];
    trimStatus: string;
    directStorage: string;
  };
  network: {
    summaryBadge: string;
    adapters: NetworkAdapter[];
    bluetoothName: string;
    bluetoothStatus: string;
    pairedDevices: { name: string; type: string; battery: string }[];
    dnsInfo: string;
    packetLoss: string;
  };
  certification: {
    sha256Hash: string;
    profileIdentifier: string;
    generatedAtUtc: string;
    editionLabel: string;
    rows: AuditRow[];
    dmiTopology: string[];
    pcieTree: string[];
    securityTpm: string[];
  };
  sensors: SensorRail[];
}

export interface InspectedComponent {
  title: string;
  category: string;
  subtitle: string;
  registers: { label: string; value: string; mono?: boolean }[];
}

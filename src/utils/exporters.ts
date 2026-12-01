import { HardwareProfile } from '../types/hardware';

export function exportJsonProfile(profile: HardwareProfile): void {
  const payload = {
    exportedAt: new Date().toISOString(),
    source: 'SpecCheck Core Hardware Profiler (specs.webvi.be)',
    profile,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `speccheck-${profile.rigTag.toLowerCase()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportPngSnapshot(profile: HardwareProfile, isDark: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = isDark ? '#10131a' : '#f1f5f9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header bar
  ctx.fillStyle = isDark ? '#0b0e14' : '#ffffff';
  ctx.fillRect(40, 36, 1200, 96);
  ctx.strokeStyle = isDark ? '#00f0ff44' : '#0284c744';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 36, 1200, 96);

  ctx.fillStyle = isDark ? '#00f0ff' : '#0284c7';
  ctx.font = 'bold 30px "Space Grotesk", sans-serif';
  ctx.fillText('SPECCHECK // HARDWARE DIAGNOSTICS REPORT', 70, 82);

  ctx.fillStyle = isDark ? '#b9cacb' : '#475569';
  ctx.font = '16px "JetBrains Mono", monospace';
  ctx.fillText(
    `${profile.hostname} · ${profile.osFull} · ${profile.certification.sha256Hash}`,
    70,
    112
  );

  // Cards
  const cards = [
    {
      title: 'CENTRAL PROCESSOR',
      primary: profile.cpu.name,
      sub: profile.cpu.summary,
      stat: `${profile.cpu.activeFreqGhz.toFixed(2)} GHz · ${profile.cpu.coreTempC.toFixed(1)}°C`,
      color: isDark ? '#00f0ff' : '#0284c7',
    },
    {
      title: 'MEMORY ARCHITECTURE',
      primary: `${profile.memory.typeLabel} (${profile.memory.speedMhz} MHz)`,
      sub: `${profile.memory.kitName} · ${profile.memory.timings}`,
      stat: `${profile.memory.usedGb.toFixed(1)} / ${profile.memory.totalGb} GB Used`,
      color: isDark ? '#b0c6ff' : '#4338ca',
    },
    {
      title: 'DISCRETE GPU & COMPUTE',
      primary: profile.gpu.name,
      sub: profile.gpu.vramSummary,
      stat: `${profile.gpu.engineClockMhz} MHz · ${profile.gpu.coreTempC.toFixed(1)}°C`,
      color: isDark ? '#34f885' : '#059669',
    },
    {
      title: 'MOTHERBOARD & STORAGE',
      primary: profile.motherboard,
      sub: profile.storage.summaryBadge,
      stat: `${profile.biosVersion} · ${profile.certification.profileIdentifier}`,
      color: isDark ? '#7df4ff' : '#0369a1',
    },
  ];

  cards.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 40 + col * 612;
    const y = 160 + row * 240;

    ctx.fillStyle = isDark ? '#191c22' : '#ffffff';
    ctx.fillRect(x, y, 588, 212);
    ctx.strokeStyle = isDark ? '#32353c' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, 588, 212);

    ctx.fillStyle = c.color;
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.fillText(c.title, x + 28, y + 40);

    ctx.fillStyle = isDark ? '#e1e2eb' : '#0f172a';
    ctx.font = 'bold 26px "Space Grotesk", sans-serif';
    ctx.fillText(c.primary.slice(0, 38), x + 28, y + 86);

    ctx.fillStyle = isDark ? '#849495' : '#475569';
    ctx.font = '15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(c.sub.slice(0, 56), x + 28, y + 124);

    ctx.fillStyle = c.color;
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText(c.stat, x + 28, y + 174);
  });

  // Footer
  ctx.fillStyle = isDark ? '#849495' : '#64748b';
  ctx.font = '14px "JetBrains Mono", monospace';
  ctx.fillText(
    `Generated via SpecCheck (specs.webvi.be) · Powered by WebVibe · ${new Date().toUTCString()}`,
    40,
    680
  );

  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `speccheck-${profile.rigTag.toLowerCase()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

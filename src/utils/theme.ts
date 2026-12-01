import { ThemeMode } from '../types/hardware';

export const THEME_CYCLE: readonly ThemeMode[] = ['dark', 'light', 'auto'] as const;

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  const idx = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
}

export function resolveIsDark(mode: ThemeMode, systemPrefersDark: boolean): boolean {
  if (mode === 'auto') return systemPrefersDark;
  return mode === 'dark';
}

export interface ThemeMeta {
  mode: ThemeMode;
  label: string;
  nextLabel: string;
  iconName: 'moon' | 'sun' | 'monitor';
  ariaLabel: string;
}

export function getThemeMeta(mode: ThemeMode): ThemeMeta {
  const next = getNextThemeMode(mode);
  const labels: Record<ThemeMode, string> = {
    dark: 'Dark',
    light: 'Light',
    auto: 'Auto',
  };
  const iconName: 'moon' | 'sun' | 'monitor' =
    mode === 'dark' ? 'moon' : mode === 'light' ? 'sun' : 'monitor';

  return {
    mode,
    label: labels[mode],
    nextLabel: labels[next],
    iconName,
    ariaLabel: `Theme: ${labels[mode]} mode. Switch to ${labels[next]} mode`,
  };
}

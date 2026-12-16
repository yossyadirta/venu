import { useState, useCallback, useMemo } from 'react';

export type ColorCopyFormat = 'hex' | 'cssVar';

export interface SwatchToken {
  weight: string;
  hex: string;
  cssVar: string;
  contrast: 'AA' | 'AAA';
  darkText: boolean;
}

export interface PaletteGroup {
  name: string;
  description: string;
  baseHex: string;
  swatches: SwatchToken[];
}

export const COLOR_PALETTES: PaletteGroup[] = [
  {
    name: 'Primary (Venu Blue)',
    description: 'Core interactive brand color for primary actions, active states, and focus rings',
    baseHex: '#3b82f6',
    swatches: [
      {
        weight: '50',
        hex: '#eff6ff',
        cssVar: 'var(--color-primary-50)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '100',
        hex: '#dbeafe',
        cssVar: 'var(--color-primary-100)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '200',
        hex: '#bfdbfe',
        cssVar: 'var(--color-primary-200)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '300',
        hex: '#93c5fd',
        cssVar: 'var(--color-primary-300)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '400',
        hex: '#60a5fa',
        cssVar: 'var(--color-primary-400)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '500',
        hex: '#3b82f6',
        cssVar: 'var(--color-primary-500)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '600',
        hex: '#2563eb',
        cssVar: 'var(--color-primary-600)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '700',
        hex: '#1d4ed8',
        cssVar: 'var(--color-primary-700)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '800',
        hex: '#1e40af',
        cssVar: 'var(--color-primary-800)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '900',
        hex: '#1e3a8a',
        cssVar: 'var(--color-primary-900)',
        contrast: 'AAA',
        darkText: false,
      },
    ],
  },
  {
    name: 'Neutral (Slate)',
    description: 'Structural surfaces, borders, subtle backgrounds, and typographic hierarchy',
    baseHex: '#64748b',
    swatches: [
      {
        weight: '50',
        hex: '#f8fafc',
        cssVar: 'var(--color-neutral-50)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '100',
        hex: '#f1f5f9',
        cssVar: 'var(--color-neutral-100)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '200',
        hex: '#e2e8f0',
        cssVar: 'var(--color-neutral-200)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '300',
        hex: '#cbd5e1',
        cssVar: 'var(--color-neutral-300)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '400',
        hex: '#94a3b8',
        cssVar: 'var(--color-neutral-400)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '500',
        hex: '#64748b',
        cssVar: 'var(--color-neutral-500)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '600',
        hex: '#475569',
        cssVar: 'var(--color-neutral-600)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '700',
        hex: '#334155',
        cssVar: 'var(--color-neutral-700)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '800',
        hex: '#1e293b',
        cssVar: 'var(--color-neutral-800)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '900',
        hex: '#0f172a',
        cssVar: 'var(--color-neutral-900)',
        contrast: 'AAA',
        darkText: false,
      },
    ],
  },
  {
    name: 'Success (Emerald)',
    description: 'Positive feedback, available inventory indicators, and completed states',
    baseHex: '#10b981',
    swatches: [
      {
        weight: '50',
        hex: '#ecfdf5',
        cssVar: 'var(--color-success-50)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '100',
        hex: '#d1fae5',
        cssVar: 'var(--color-success-100)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '200',
        hex: '#a7f3d0',
        cssVar: 'var(--color-success-200)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '300',
        hex: '#6ee7b7',
        cssVar: 'var(--color-success-300)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '400',
        hex: '#34d399',
        cssVar: 'var(--color-success-400)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '500',
        hex: '#10b981',
        cssVar: 'var(--color-success-500)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '600',
        hex: '#059669',
        cssVar: 'var(--color-success-600)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '700',
        hex: '#047857',
        cssVar: 'var(--color-success-700)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '800',
        hex: '#065f46',
        cssVar: 'var(--color-success-800)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '900',
        hex: '#064e3b',
        cssVar: 'var(--color-success-900)',
        contrast: 'AAA',
        darkText: false,
      },
    ],
  },
  {
    name: 'Warning (Amber)',
    description: 'Cautionary alerts, low-stock badges, and expiring reservation timers',
    baseHex: '#f59e0b',
    swatches: [
      {
        weight: '50',
        hex: '#fffbeb',
        cssVar: 'var(--color-warning-50)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '100',
        hex: '#fef3c7',
        cssVar: 'var(--color-warning-100)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '200',
        hex: '#fde68a',
        cssVar: 'var(--color-warning-200)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '300',
        hex: '#fcd34d',
        cssVar: 'var(--color-warning-300)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '400',
        hex: '#fbbf24',
        cssVar: 'var(--color-warning-400)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '500',
        hex: '#f59e0b',
        cssVar: 'var(--color-warning-500)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '600',
        hex: '#d97706',
        cssVar: 'var(--color-warning-600)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '700',
        hex: '#b45309',
        cssVar: 'var(--color-warning-700)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '800',
        hex: '#92400e',
        cssVar: 'var(--color-warning-800)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '900',
        hex: '#78350f',
        cssVar: 'var(--color-warning-900)',
        contrast: 'AAA',
        darkText: false,
      },
    ],
  },
  {
    name: 'Danger (Red)',
    description: 'Destructive actions, validation errors, and urgent selling-fast indicators',
    baseHex: '#ef4444',
    swatches: [
      {
        weight: '50',
        hex: '#fef2f2',
        cssVar: 'var(--color-danger-50)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '100',
        hex: '#fee2e2',
        cssVar: 'var(--color-danger-100)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '200',
        hex: '#fecaca',
        cssVar: 'var(--color-danger-200)',
        contrast: 'AAA',
        darkText: true,
      },
      {
        weight: '300',
        hex: '#fca5a5',
        cssVar: 'var(--color-danger-300)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '400',
        hex: '#f87171',
        cssVar: 'var(--color-danger-400)',
        contrast: 'AA',
        darkText: true,
      },
      {
        weight: '500',
        hex: '#ef4444',
        cssVar: 'var(--color-danger-500)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '600',
        hex: '#dc2626',
        cssVar: 'var(--color-danger-600)',
        contrast: 'AA',
        darkText: false,
      },
      {
        weight: '700',
        hex: '#b91c1c',
        cssVar: 'var(--color-danger-700)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '800',
        hex: '#991b1b',
        cssVar: 'var(--color-danger-800)',
        contrast: 'AAA',
        darkText: false,
      },
      {
        weight: '900',
        hex: '#7f1d1d',
        cssVar: 'var(--color-danger-900)',
        contrast: 'AAA',
        darkText: false,
      },
    ],
  },
];

export interface TypographyScaleRow {
  variant: string;
  sizeSpec: string;
  tracking: string;
  weight: string;
  className: string;
}

export const TYPOGRAPHY_SCALE: TypographyScaleRow[] = [
  {
    variant: 'Display',
    sizeSpec: 'clamp(40px, 6vw, 72px)',
    tracking: '-0.04em',
    weight: '900 (Black)',
    className: 'text-5xl md:text-6xl font-black tracking-[-0.04em] leading-none text-slate-900',
  },
  {
    variant: 'H1 / 48px',
    sizeSpec: 'clamp(32px, 4vw, 56px)',
    tracking: '-0.04em',
    weight: '800 (Extrabold)',
    className: 'text-4xl md:text-5xl font-extrabold tracking-tight leading-none text-slate-900',
  },
  {
    variant: 'H2 / 36px',
    sizeSpec: 'clamp(24px, 3vw, 40px)',
    tracking: '-0.03em',
    weight: '700 (Bold)',
    className: 'text-3xl md:text-4xl font-bold tracking-tight leading-tight text-slate-900',
  },
  {
    variant: 'H3 / 24px',
    sizeSpec: 'clamp(18px, 2vw, 24px)',
    tracking: '-0.02em',
    weight: '600 (Semibold)',
    className: 'text-xl md:text-2xl font-semibold leading-snug text-slate-800',
  },
  {
    variant: 'Body / 16px',
    sizeSpec: '16px (1rem)',
    tracking: '0em',
    weight: '400 (Regular)',
    className: 'text-base text-slate-600 leading-relaxed',
  },
  {
    variant: 'Caption / 12px',
    sizeSpec: '12px (0.75rem)',
    tracking: '0.08em',
    weight: '700 (Bold Upper)',
    className: 'text-xs text-slate-500 uppercase tracking-wider font-bold',
  },
];

export const RADIUS_TOKENS = [
  { name: 'loka-sm', px: '8px', className: 'rounded-[8px]' },
  { name: 'loka-md', px: '12px', className: 'rounded-[12px]' },
  { name: 'loka-lg', px: '16px', className: 'rounded-[16px]' },
  { name: 'loka-xl', px: '20px', className: 'rounded-[20px]' },
  { name: 'loka-2xl', px: '24px', className: 'rounded-[24px]' },
  { name: 'full', px: '9999px', className: 'rounded-full' },
];

export const SPACING_TOKENS = [
  { token: 'space-1', px: 4 },
  { token: 'space-2', px: 8 },
  { token: 'space-3', px: 12 },
  { token: 'space-4', px: 16 },
  { token: 'space-6', px: 24 },
  { token: 'space-8', px: 32 },
  { token: 'space-12', px: 48 },
  { token: 'space-16', px: 64 },
];

export const EASING_TOKENS = [
  {
    name: 'Loka Spring',
    token: 'cubic-bezier(0.16, 1, 0.3, 1)',
    duration: '400ms',
    usage: 'Primary buttons, drawers, nav transitions, and surface elevations',
    color: 'bg-blue-600',
    svgPath: 'M 10 90 C 26 10, 40 10, 90 10',
  },
  {
    name: 'Bounce Out',
    token: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    duration: '500ms',
    usage: 'Tactile badges, checkmarks, and celebratory micro-interactions',
    color: 'bg-purple-600',
    svgPath: 'M 10 90 C 44 -20, 64 10, 90 10',
  },
  {
    name: 'Ease Out',
    token: 'cubic-bezier(0, 0, 0.2, 1)',
    duration: '300ms',
    usage: 'Subtle opacity fades, hover borders, and tooltip disclosures',
    color: 'bg-emerald-600',
    svgPath: 'M 10 90 C 10 40, 30 10, 90 10',
  },
];

export function useDesignTokens(iconNames: string[]) {
  const [previewText, setPreviewText] = useState('Sphinx of black quartz, judge my vow');
  const [copyFormat, setCopyFormat] = useState<ColorCopyFormat>('hex');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [iconSearch, setIconSearch] = useState('');
  const [motionKey, setMotionKey] = useState(0);
  const [activeZLayer, setActiveZLayer] = useState<string | null>(null);

  const copyToClipboard = useCallback((value: string, label?: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    const display = label || value;
    setCopiedToken(display);
    setTimeout(() => {
      setCopiedToken((current) => (current === display ? null : current));
    }, 2000);
  }, []);

  const replayMotion = useCallback(() => {
    setMotionKey((prev) => prev + 1);
  }, []);

  const filteredIconNames = useMemo(() => {
    if (!iconSearch.trim()) return iconNames;
    const q = iconSearch.toLowerCase();
    return iconNames.filter((name) => name.toLowerCase().includes(q));
  }, [iconNames, iconSearch]);

  return {
    previewText,
    setPreviewText,
    copyFormat,
    setCopyFormat,
    copiedToken,
    copyToClipboard,
    iconSearch,
    setIconSearch,
    filteredIconNames,
    motionKey,
    replayMotion,
    activeZLayer,
    setActiveZLayer,
  };
}

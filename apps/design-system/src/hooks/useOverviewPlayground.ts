import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

export interface AccentPreset {
  id: string;
  name: string;
  token: string;
  hex: string;
  softBg: string;
  ring: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'electric-blue',
    name: 'Electric Blue',
    token: '--color-primary-600',
    hex: '#2563eb',
    softBg: 'rgba(37, 99, 235, 0.1)',
    ring: 'rgba(37, 99, 235, 0.25)',
  },
  {
    id: 'emerald-pulse',
    name: 'Emerald',
    token: '--color-success-600',
    hex: '#059669',
    softBg: 'rgba(5, 150, 105, 0.1)',
    ring: 'rgba(5, 150, 105, 0.25)',
  },
  {
    id: 'amber-stage',
    name: 'Amber',
    token: '--color-warning-600',
    hex: '#d97706',
    softBg: 'rgba(217, 119, 6, 0.1)',
    ring: 'rgba(217, 119, 6, 0.25)',
  },
  {
    id: 'crimson-live',
    name: 'Crimson',
    token: '--color-danger-600',
    hex: '#dc2626',
    softBg: 'rgba(220, 38, 38, 0.1)',
    ring: 'rgba(220, 38, 38, 0.25)',
  },
];

export const PRIMITIVE_CATEGORIES = [
  'All Primitives',
  'Inputs & Forms',
  'Feedback',
  'Data Display',
  'Navigation',
] as const;

export type PrimitiveCategory = (typeof PRIMITIVE_CATEGORIES)[number];

export interface PrimitiveCatalogItem {
  name: string;
  category: Exclude<PrimitiveCategory, 'All Primitives'>;
  description: string;
}

export const PRIMITIVE_CATALOG: PrimitiveCatalogItem[] = [
  { name: 'Button', category: 'Inputs & Forms', description: 'Spring-physics action triggers with 8 variants' },
  { name: 'Input', category: 'Inputs & Forms', description: 'Accessible text input with validation states' },
  { name: 'SearchBar', category: 'Inputs & Forms', description: 'Compound location & date search field' },
  { name: 'FormField', category: 'Inputs & Forms', description: 'Label, helper text, and ARIA error wrapper' },
  { name: 'Checkbox', category: 'Inputs & Forms', description: 'Custom animated checkmark control' },
  { name: 'Radio', category: 'Inputs & Forms', description: 'Single-choice tactile selection control' },
  { name: 'FilterChip', category: 'Navigation', description: 'Toggleable pill tag for instant filtering' },
  { name: 'Calendar', category: 'Inputs & Forms', description: 'Interactive date matrix for scheduling' },
  { name: 'Card', category: 'Data Display', description: 'Glassmorphic surface container with hover lift' },
  { name: 'Badge', category: 'Data Display', description: 'Semantic status & category micro-labels' },
  { name: 'Typography', category: 'Data Display', description: 'Fluid typographic scale & semantic headings' },
  { name: 'Accordion', category: 'Data Display', description: 'Smooth height-animated collapsible disclosure' },
  { name: 'Separator', category: 'Data Display', description: 'Structural hairline divider for layouts' },
  { name: 'Toast', category: 'Feedback', description: 'Non-blocking floating status notification' },
  { name: 'Skeleton', category: 'Feedback', description: 'Shimmering placeholder for async loading states' },
];

export function useOverviewPlayground() {
  const heroContainerRef = useRef<HTMLDivElement | null>(null);
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [selectedAccent, setSelectedAccent] = useState<AccentPreset>(ACCENT_PRESETS[0]);
  const [activeCategory, setActiveCategory] = useState<PrimitiveCategory>('All Primitives');
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonVariant, setButtonVariant] = useState<'primary' | 'secondary' | 'outline'>('primary');
  const [realtimeQueueToggle, setRealtimeQueueToggle] = useState(true);
  const [reducedMotionToggle, setReducedMotionToggle] = useState(false);
  const [previewNotification, setPreviewNotification] = useState<string | null>(null);
  const [heroChip, setHeroChip] = useState<'Tokens' | 'Primitives' | 'Motion'>('Primitives');

  useEffect(() => {
    if (!heroContainerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.loka-hero-animate',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );
    }, heroContainerRef);

    return () => ctx.revert();
  }, []);

  const copyInstallCommand = useCallback(() => {
    const command = 'npm i loka';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(command).catch(() => {});
    }
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2200);
  }, []);

  const triggerPreviewNotification = useCallback((label: string) => {
    setPreviewNotification(label);
    setTimeout(() => {
      setPreviewNotification((current) => (current === label ? null : current));
    }, 2600);
  }, []);

  const filteredPrimitives = PRIMITIVE_CATALOG.filter((item) => {
    const matchesCategory =
      activeCategory === 'All Primitives' || item.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return {
    heroContainerRef,
    copiedCommand,
    copyInstallCommand,
    selectedAccent,
    setSelectedAccent,
    accentPresets: ACCENT_PRESETS,
    activeCategory,
    setActiveCategory,
    categories: PRIMITIVE_CATEGORIES,
    searchQuery,
    setSearchQuery,
    filteredPrimitives,
    buttonVariant,
    setButtonVariant,
    realtimeQueueToggle,
    setRealtimeQueueToggle,
    reducedMotionToggle,
    setReducedMotionToggle,
    previewNotification,
    triggerPreviewNotification,
    heroChip,
    setHeroChip,
  };
}

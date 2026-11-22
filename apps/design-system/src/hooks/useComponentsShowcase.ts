import { useState, useCallback, useMemo } from 'react';

export type PlaygroundComponentType = 'Button' | 'Badge' | 'Input' | 'FilterChip';

export type ButtonVariantOption =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'pill-primary'
  | 'pill-outline';

export type ButtonSizeOption = 'sm' | 'md' | 'lg';

export type BadgeVariantOption =
  | 'default'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'urgent'
  | 'outline';

export interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface PropRow {
  component: string;
  prop: string;
  type: string;
  defaultValue: string;
  description: string;
}

export const COMPONENT_SECTION_TABS = [
  { id: 'all', label: 'All Components' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'forms', label: 'Forms & Inputs' },
  { id: 'discovery', label: 'Search & Calendar' },
  { id: 'surfaces', label: 'Cards, Badges & Accordion' },
  { id: 'feedback', label: 'Overlays & Skeleton' },
] as const;

export type SectionTabId = (typeof COMPONENT_SECTION_TABS)[number]['id'];

export const PROPS_REFERENCE: PropRow[] = [
  {
    component: 'Button',
    prop: 'variant',
    type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'pill-primary' | 'pill-outline'",
    defaultValue: "'primary'",
    description: 'Controls surface color, border treatment, and hover shadow',
  },
  {
    component: 'Button',
    prop: 'size',
    type: "'sm' | 'md' | 'lg' | 'icon'",
    defaultValue: "'md'",
    description: 'Sets button height, horizontal padding, and font size',
  },
  {
    component: 'Button',
    prop: 'isLoading',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Renders inline spinner and disables pointer interaction',
  },
  {
    component: 'Badge',
    prop: 'variant',
    type: "'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'urgent'",
    defaultValue: "'default'",
    description: 'Applies semantic background and text color tokens',
  },
  {
    component: 'FormField',
    prop: 'error',
    type: 'string',
    defaultValue: 'undefined',
    description: 'Displays validation error message beneath the input slot',
  },
  {
    component: 'FilterChip',
    prop: 'active',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Highlights chip with primary subtle background and border',
  },
  {
    component: 'Accordion',
    prop: 'allowMultiple',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Permits multiple disclosure panels to stay expanded simultaneously',
  },
  {
    component: 'Calendar',
    prop: 'mode',
    type: "'single' | 'range' | 'multiple'",
    defaultValue: "'single'",
    description: 'Configures date selection behavior for react-day-picker',
  },
];

export const ACCORDION_ITEMS = [
  {
    id: 'composition',
    title: 'How do Loka components handle custom styling?',
    content:
      'Every component accepts a className prop merged safely via clsx and tailwind-merge, allowing you to override layout utilities without specificity conflicts.',
  },
  {
    id: 'accessibility',
    title: 'Are form controls keyboard and screen-reader accessible?',
    content:
      'Yes. Checkbox, Radio, Input, and FormField wrap native HTML elements with semantic labels, focus-visible rings, and ARIA state attributes.',
  },
  {
    id: 'theming',
    title: 'Can I use Loka across multiple independent projects?',
    content:
      'Yes. Loka primitives are strictly decoupled from application business logic and rely on shared CSS custom properties and Tailwind tokens.',
  },
];

export function useComponentsShowcase() {
  const [activeSection, setActiveSection] = useState<SectionTabId>('all');
  const [playgroundComponent, setPlaygroundComponent] =
    useState<PlaygroundComponentType>('Button');
  const [btnVariant, setBtnVariant] = useState<ButtonVariantOption>('primary');
  const [btnSize, setBtnSize] = useState<ButtonSizeOption>('md');
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnLabel, setBtnLabel] = useState('Continue to Checkout');

  const [badgeVariant, setBadgeVariant] = useState<BadgeVariantOption>('default');
  const [badgeLabel, setBadgeLabel] = useState('Early Bird Available');

  const [inputLabel, setInputLabel] = useState('Work Email');
  const [inputPlaceholder, setInputPlaceholder] = useState('you@company.com');
  const [inputRequired, setInputRequired] = useState(true);
  const [inputError, setInputError] = useState(false);

  const [chipActive, setChipActive] = useState(true);
  const [chipLabel, setChipLabel] = useState('Design Systems');

  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [activeTab, setActiveTab] = useState('Overview');
  const [toggle, setToggle] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [activeChips, setActiveChips] = useState<string[]>(['Design', 'Frontend']);
  const [selectedRadio, setSelectedRadio] = useState('pro');
  const [checkedTerms, setCheckedTerms] = useState(true);
  const [checkedUpdates, setCheckedUpdates] = useState(false);
  const [isSkeletonLoading, setIsSkeletonLoading] = useState(true);

  const copyCode = useCallback((id: string, code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCodeId(id);
    setTimeout(() => {
      setCopiedCodeId((current) => (current === id ? null : current));
    }, 2000);
  }, []);

  const addToast = useCallback((type: 'success' | 'error' | 'info') => {
    const id = Date.now();
    const messages = {
      success: 'Changes saved to your workspace',
      error: 'Unable to process request. Please retry',
      info: 'New component tokens synchronized',
    };
    setToasts((prev) => [...prev, { id, message: messages[type], type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  const toggleChip = useCallback((chip: string) => {
    setActiveChips((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  }, []);

  const playgroundCode = useMemo(() => {
    if (playgroundComponent === 'Button') {
      const props = [
        `variant="${btnVariant}"`,
        `size="${btnSize}"`,
        btnLoading ? 'isLoading' : '',
        btnDisabled ? 'disabled' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return `import { Button } from 'loka';\n\n<Button ${props}>\n  ${btnLabel}\n</Button>`;
    }

    if (playgroundComponent === 'Badge') {
      return `import { Badge } from 'loka';\n\n<Badge variant="${badgeVariant}">\n  ${badgeLabel}\n</Badge>`;
    }

    if (playgroundComponent === 'Input') {
      const errorProp = inputError ? ' error="Please enter a valid email address"' : '';
      const reqProp = inputRequired ? ' required' : '';
      return `import { FormField, Input } from 'loka';\n\n<FormField label="${inputLabel}"${reqProp}${errorProp}>\n  <Input placeholder="${inputPlaceholder}" error={${inputError}} />\n</FormField>`;
    }

    return `import { FilterChip } from 'loka';\n\n<FilterChip label="${chipLabel}" active={${chipActive}} />`;
  }, [
    playgroundComponent,
    btnVariant,
    btnSize,
    btnLoading,
    btnDisabled,
    btnLabel,
    badgeVariant,
    badgeLabel,
    inputLabel,
    inputPlaceholder,
    inputRequired,
    inputError,
    chipLabel,
    chipActive,
  ]);

  const isSectionVisible = useCallback(
    (sectionId: Exclude<SectionTabId, 'all'>) =>
      activeSection === 'all' || activeSection === sectionId,
    [activeSection]
  );

  return {
    activeSection,
    setActiveSection,
    isSectionVisible,
    playgroundComponent,
    setPlaygroundComponent,
    btnVariant,
    setBtnVariant,
    btnSize,
    setBtnSize,
    btnLoading,
    setBtnLoading,
    btnDisabled,
    setBtnDisabled,
    btnLabel,
    setBtnLabel,
    badgeVariant,
    setBadgeVariant,
    badgeLabel,
    setBadgeLabel,
    inputLabel,
    setInputLabel,
    inputPlaceholder,
    setInputPlaceholder,
    inputRequired,
    setInputRequired,
    inputError,
    setInputError,
    chipActive,
    setChipActive,
    chipLabel,
    setChipLabel,
    playgroundCode,
    copiedCodeId,
    copyCode,
    isModalOpen,
    setIsModalOpen,
    toasts,
    addToast,
    activeTab,
    setActiveTab,
    toggle,
    setToggle,
    selectedDate,
    setSelectedDate,
    activeChips,
    toggleChip,
    selectedRadio,
    setSelectedRadio,
    checkedTerms,
    setCheckedTerms,
    checkedUpdates,
    setCheckedUpdates,
    isSkeletonLoading,
    setIsSkeletonLoading,
  };
}

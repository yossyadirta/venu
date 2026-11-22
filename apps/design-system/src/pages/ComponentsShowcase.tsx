import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Mail,
  Check,
  X,
  Bell,
  ArrowRight,
  Activity,
  Trash,
  MapPin,
  Copy,
  Sliders,
  Code2,
  Calendar as CalendarIcon,
  Layers,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  Button,
  Badge,
  Input,
  FormField,
  Checkbox,
  RadioGroup,
  FilterChip,
  SearchBar,
  Calendar,
  Accordion,
  Skeleton,
  Separator,
} from 'loka';
import {
  useComponentsShowcase,
  COMPONENT_SECTION_TABS,
  PROPS_REFERENCE,
  ACCORDION_ITEMS,
  type ButtonVariantOption,
  type ButtonSizeOption,
  type BadgeVariantOption,
  type PlaygroundComponentType,
} from '../hooks/useComponentsShowcase';

const BUTTON_VARIANTS: ButtonVariantOption[] = [
  'primary',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'pill-primary',
  'pill-outline',
];

const BUTTON_SIZES: ButtonSizeOption[] = ['sm', 'md', 'lg'];

const BADGE_VARIANTS: BadgeVariantOption[] = [
  'default',
  'secondary',
  'success',
  'warning',
  'urgent',
  'outline',
];

const DISCOVERY_CHIPS = [
  'Design',
  'Frontend',
  'Architecture',
  'Accessibility',
  'Motion',
  'Tokens',
];

function CodeCopyButton({
  id,
  code,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  copiedId: string | null;
  onCopy: (id: string, code: string) => void;
}) {
  const isCopied = copiedId === id;
  return (
    <button
      type="button"
      onClick={() => onCopy(id, code)}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 border border-slate-200/80 hover:border-blue-200 text-xs font-mono font-medium transition-all"
    >
      {isCopied ? (
        <>
          <Check size={13} className="text-emerald-600" />
          <span className="text-emerald-700">Copied JSX</span>
        </>
      ) : (
        <>
          <Copy size={13} />
          <span>Copy JSX</span>
        </>
      )}
    </button>
  );
}

export default function ComponentsShowcase() {
  const {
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
  } = useComponentsShowcase();

  const tabs = ['Overview', 'Analytics', 'Settings'];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:p-12 relative z-10">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">
          Components
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed mb-8">
          Interactive building blocks of Loka. Every primitive combines accessible HTML semantics,
          tactile spring physics, and customizable props.
        </p>

        <div className="flex flex-wrap gap-2">
          {COMPONENT_SECTION_TABS.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                    : 'bg-white/80 text-slate-600 border border-slate-200/80 hover:border-blue-200 hover:text-blue-600'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <section className="mb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600 shadow-sm border border-blue-200">
              <Sliders size={22} />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Interactive Playground
              </h2>
              <p className="text-sm text-slate-500">
                Configure props in real time and copy the generated JSX snippet
              </p>
            </div>
          </div>

          <div className="flex gap-1.5 p-1 bg-slate-200/70 rounded-xl self-start sm:self-auto">
            {(['Button', 'Badge', 'Input', 'FilterChip'] as PlaygroundComponentType[]).map(
              (comp) => (
                <button
                  key={comp}
                  type="button"
                  onClick={() => setPlaygroundComponent(comp)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    playgroundComponent === comp
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {comp}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-white/85 backdrop-blur-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200/80 bg-gradient-to-br from-slate-50/70 via-white to-blue-50/30">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>LIVE CANVAS</span>
              <span>{`<${playgroundComponent} />`}</span>
            </div>

            <div className="my-12 min-h-[140px] flex items-center justify-center">
              {playgroundComponent === 'Button' && (
                <Button
                  variant={btnVariant}
                  size={btnSize}
                  isLoading={btnLoading}
                  disabled={btnDisabled}
                  onClick={() => addToast('info')}
                >
                  {btnLabel}
                </Button>
              )}

              {playgroundComponent === 'Badge' && (
                <Badge variant={badgeVariant} className="text-sm px-4 py-1.5">
                  {badgeLabel}
                </Badge>
              )}

              {playgroundComponent === 'Input' && (
                <div className="w-full max-w-sm">
                  <FormField
                    label={inputLabel}
                    required={inputRequired}
                    error={inputError ? 'Please enter a valid email address' : undefined}
                  >
                    <Input placeholder={inputPlaceholder} error={inputError} />
                  </FormField>
                </div>
              )}

              {playgroundComponent === 'FilterChip' && (
                <FilterChip
                  label={chipLabel}
                  active={chipActive}
                  onClick={() => setChipActive(!chipActive)}
                />
              )}
            </div>

            <div className="rounded-2xl bg-slate-900 text-slate-100 p-4 border border-slate-800">
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-800">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-400">
                  <Code2 size={14} />
                  <span>JSX Output</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyCode('playground-code', playgroundCode)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 transition-colors"
                >
                  {copiedCodeId === 'playground-code' ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
                <code>{playgroundCode}</code>
              </pre>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 bg-white flex flex-col justify-between">
            <div className="space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Prop Controls
              </div>

              {playgroundComponent === 'Button' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Label Text
                    </label>
                    <input
                      type="text"
                      value={btnLabel}
                      onChange={(e) => setBtnLabel(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Variant
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {BUTTON_VARIANTS.map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setBtnVariant(v)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-all ${
                            btnVariant === v
                              ? 'bg-blue-50 border-blue-500 text-blue-700'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">Size</label>
                    <div className="flex gap-2">
                      {BUTTON_SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setBtnSize(s)}
                          className={`flex-1 py-2 rounded-xl text-xs font-semibold border uppercase transition-all ${
                            btnSize === s
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <Checkbox
                      checked={btnLoading}
                      onChange={(e) => setBtnLoading(e.target.checked)}
                      label="isLoading"
                      description="Show spinner and block duplicate clicks"
                    />
                    <Checkbox
                      checked={btnDisabled}
                      onChange={(e) => setBtnDisabled(e.target.checked)}
                      label="disabled"
                      description="Mute opacity and disable pointer events"
                    />
                  </div>
                </>
              )}

              {playgroundComponent === 'Badge' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={badgeLabel}
                      onChange={(e) => setBadgeLabel(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Variant
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {BADGE_VARIANTS.map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setBadgeVariant(v)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border capitalize text-left transition-all ${
                            badgeVariant === v
                              ? 'bg-blue-50 border-blue-500 text-blue-700'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {playgroundComponent === 'Input' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Field Label
                    </label>
                    <input
                      type="text"
                      value={inputLabel}
                      onChange={(e) => setInputLabel(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Placeholder
                    </label>
                    <input
                      type="text"
                      value={inputPlaceholder}
                      onChange={(e) => setInputPlaceholder(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="pt-2 space-y-2.5">
                    <Checkbox
                      checked={inputRequired}
                      onChange={(e) => setInputRequired(e.target.checked)}
                      label="required"
                      description="Appends required asterisk indicator to FormField"
                    />
                    <Checkbox
                      checked={inputError}
                      onChange={(e) => setInputError(e.target.checked)}
                      label="error state"
                      description="Highlights red focus ring and displays validation message"
                    />
                  </div>
                </>
              )}

              {playgroundComponent === 'FilterChip' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Chip Label
                    </label>
                    <input
                      type="text"
                      value={chipLabel}
                      onChange={(e) => setChipLabel(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="pt-2">
                    <Checkbox
                      checked={chipActive}
                      onChange={(e) => setChipActive(e.target.checked)}
                      label="active"
                      description="Toggles active primary border and subtle fill"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 text-xs text-slate-400">
              All props are strictly typed with TypeScript autocomplete
            </div>
          </div>
        </div>
      </section>

      {isSectionVisible('buttons') && (
        <section className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Buttons</h2>
              <p className="text-slate-500 mt-1">
                Eight semantic variants with spring scale feedback and loading indicators
              </p>
            </div>
            <CodeCopyButton
              id="buttons-section"
              code={`import { Button } from 'loka';\n\n<Button variant="primary">Primary</Button>\n<Button variant="pill-primary">Pill Primary</Button>\n<Button variant="outline">Outline</Button>`}
              copiedId={copiedCodeId}
              onCopy={copyCode}
            />
          </div>

          <div className="p-8 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm space-y-8">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                Standard & Pill Variants
              </h3>
              <div className="flex flex-wrap gap-3.5">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="pill-primary">Pill Primary</Button>
                <Button variant="pill-outline">Pill Outline</Button>
                <Button variant="pill-ghost">Pill Ghost</Button>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                Sizes, Icons & Loading State
              </h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small (sm)</Button>
                <Button size="md">Medium (md)</Button>
                <Button size="lg">Large (lg)</Button>
                <Button variant="primary" className="gap-2">
                  <Mail size={16} />
                  <span>Send Invite</span>
                </Button>
                <Button variant="outline" isLoading>
                  Processing
                </Button>
                <Button variant="outline" size="icon" aria-label="Search">
                  <Search size={18} />
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {isSectionVisible('forms') && (
        <section className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Inputs & Form Controls</h2>
              <p className="text-slate-500 mt-1">
                Accessible FormField wrappers, text inputs, checkboxes, and radio groups
              </p>
            </div>
            <CodeCopyButton
              id="forms-section"
              code={`import { FormField, Input, Checkbox, RadioGroup } from 'loka';\n\n<FormField label="Full Name" required>\n  <Input placeholder="Enter your name..." />\n</FormField>`}
              copiedId={copiedCodeId}
              onCopy={copyCode}
            />
          </div>

          <div className="p-8 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <FormField label="Standard Input" required>
                <Input type="text" placeholder="Enter your full name..." />
              </FormField>

              <FormField label="Input with Leading Icon">
                <div className="relative">
                  <Search
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />
                  <Input type="text" placeholder="Search components..." className="pl-10" />
                </div>
              </FormField>

              <FormField
                label="Validation Error State"
                required
                error="This workspace handle is already taken"
              >
                <Input type="text" defaultValue="loka-core" error />
              </FormField>
            </div>

            <div className="space-y-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  RadioGroup Selection
                </h3>
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <RadioGroup
                    name="plan-tier"
                    value={selectedRadio}
                    onChange={setSelectedRadio}
                    options={[
                      {
                        value: 'starter',
                        label: 'Starter Kit',
                        description: 'Core tokens and base primitives for personal apps',
                      },
                      {
                        value: 'pro',
                        label: 'Design System Pro',
                        description: 'Full 15-primitive suite with interactive documentation',
                      },
                    ]}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Checkboxes & Switch
                </h3>
                <Checkbox
                  checked={checkedTerms}
                  onChange={(e) => setCheckedTerms(e.target.checked)}
                  label="Enable strict TypeScript prop checking"
                  description="Recommended for multi-package workspaces"
                />
                <Checkbox
                  checked={checkedUpdates}
                  onChange={(e) => setCheckedUpdates(e.target.checked)}
                  label="Subscribe to design token release notes"
                />

                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-white shadow-xs mt-2">
                  <div>
                    <div className="font-medium text-sm text-slate-900">Email Notifications</div>
                    <div className="text-xs text-slate-500">Receive daily build summaries</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setToggle(!toggle)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${
                      toggle ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <motion.div
                      className="w-4 h-4 bg-white rounded-full shadow-xs"
                      animate={{ x: toggle ? 24 : 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {isSectionVisible('discovery') && (
        <section className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                SearchBar, FilterChip & Calendar
              </h2>
              <p className="text-slate-500 mt-1">
                Compound discovery controls for filtering, date picking, and query input
              </p>
            </div>
            <CodeCopyButton
              id="discovery-section"
              code={`import { SearchBar, FilterChip, Calendar } from 'loka';\n\n<SearchBar />\n<FilterChip label="Design" active />\n<Calendar mode="single" selected={date} onSelect={setDate} />`}
              copiedId={copiedCodeId}
              onCopy={copyCode}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-8 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-8">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                  Compound SearchBar
                </h3>
                <div className="overflow-x-auto pb-2">
                  <SearchBar />
                </div>
              </div>

              <Separator />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Interactive FilterChips
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {activeChips.length} selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {DISCOVERY_CHIPS.map((chip) => (
                    <FilterChip
                      key={chip}
                      label={chip}
                      active={activeChips.includes(chip)}
                      onClick={() => toggleChip(chip)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
              <div className="w-full flex items-center justify-between mb-3 px-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <CalendarIcon size={14} className="text-blue-600" />
                  <span>Calendar Primitive</span>
                </span>
                <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                  {selectedDate
                    ? selectedDate.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'No date'}
                </span>
              </div>
              <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
            </div>
          </div>
        </section>
      )}

      {isSectionVisible('surfaces') && (
        <section className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Cards, Badges & Accordion</h2>
              <p className="text-slate-500 mt-1">
                Elevated surface containers, status micro-labels, and collapsible disclosures
              </p>
            </div>
            <CodeCopyButton
              id="surfaces-section"
              code={`import { Card, Badge, Accordion } from 'loka';\n\n<Badge variant="success">Available</Badge>\n<Accordion items={items} defaultOpen="composition" />`}
              copiedId={copiedCodeId}
              onCopy={copyCode}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <motion.div
              whileHover={{
                y: -6,
                boxShadow:
                  '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.06)',
              }}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center border border-blue-100">
                    <Activity size={24} />
                  </div>
                  <Badge variant="success">Live</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  System Telemetry Card
                </h3>
                <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                  Monitor real-time component adoption, bundle footprint, and rendering performance
                  across your applications.
                </p>
              </div>
              <div className="flex items-center text-sm font-semibold text-blue-600">
                <span>Inspect Metrics</span>
                <ArrowRight
                  size={16}
                  className="ml-1 group-hover:translate-x-1 transition-transform"
                />
              </div>
            </motion.div>

            <div className="bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col justify-center gap-6">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Loka Semantic Badges
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  <Badge variant="default">Default Primary</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success">Available</Badge>
                  <Badge variant="warning">Low Stock</Badge>
                  <Badge variant="urgent">Urgent</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Solid Status Pills
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-full shadow-xs">
                    Verified
                  </span>
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full shadow-xs">
                    Featured
                  </span>
                  <span className="px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full shadow-xs">
                    Pending Review
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              Accordion Disclosure
            </h3>
            <Accordion items={ACCORDION_ITEMS} defaultOpen="composition" />
          </div>

          <div>
            <div className="mb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
              Media Card Composition
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  date: 'NOV 18',
                  title: 'Design Systems Summit',
                  venue: 'Main Auditorium',
                  price: '$120.00',
                },
                {
                  date: 'DEC 04',
                  title: 'Creative Coding Symposium',
                  venue: 'Digital Hall B',
                  price: '$85.00',
                },
                {
                  date: 'DEC 19',
                  title: 'Frontend Architecture Live',
                  venue: 'Grand Studio',
                  price: '$140.00',
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group cursor-pointer"
                >
                  <div className="h-36 bg-slate-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-sky-400/15 to-indigo-500/20 group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-lg text-xs font-bold text-slate-900 shadow-xs">
                      {item.date}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center text-slate-500 text-xs mb-4">
                      <MapPin size={13} className="mr-1 text-blue-500" /> {item.venue}
                    </div>
                    <div className="flex justify-between items-center pt-3.5 border-t border-slate-100">
                      <span className="font-bold text-sm text-slate-900">{item.price}</span>
                      <span className="text-blue-600 font-semibold text-xs inline-flex items-center gap-1">
                        <span>Select</span>
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {isSectionVisible('feedback') && (
        <section className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Overlays, Toast & Skeleton</h2>
              <p className="text-slate-500 mt-1">
                Modals, non-blocking notifications, animated tabs, and async loading placeholders
              </p>
            </div>
            <CodeCopyButton
              id="feedback-section"
              code={`import { Toast, Skeleton } from 'loka';\n\n<Toast message="Changes saved" type="success" isVisible={open} onClose={close} />\n<Skeleton className="h-16 w-16 rounded-xl" />`}
              copiedId={copiedCodeId}
              onCopy={copyCode}
            />
          </div>

          <div className="p-8 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm space-y-10">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                Spring Layout Tabs
              </h3>
              <div className="inline-flex space-x-1 p-1 bg-slate-100/90 rounded-xl border border-slate-200/60">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-6 py-2 text-sm font-semibold transition-colors rounded-lg z-10 ${
                      activeTab === tab ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-white rounded-lg shadow-xs border border-slate-200/60"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                        style={{ zIndex: -1 }}
                      />
                    )}
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200/80">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Confirmation Dialog
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Backdrop-blurred modal overlay with spring entrance animation
                </p>
                <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                  Open Confirmation Modal
                </Button>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Toast Notifications
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Trigger non-blocking status feedback in the bottom-right stack
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => addToast('success')}
                    className="px-4 py-2 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-xl border border-emerald-200 hover:bg-emerald-100 transition-colors"
                  >
                    Trigger Success
                  </button>
                  <button
                    type="button"
                    onClick={() => addToast('error')}
                    className="px-4 py-2 bg-red-50 text-red-700 text-xs font-semibold rounded-xl border border-red-200 hover:bg-red-100 transition-colors"
                  >
                    Trigger Error
                  </button>
                  <button
                    type="button"
                    onClick={() => addToast('info')}
                    className="px-4 py-2 bg-blue-50 text-blue-700 text-xs font-semibold rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    Trigger Info
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/80">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Interactive Skeleton State
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Toggle between async loading placeholders and resolved content
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSkeletonLoading((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold transition-colors"
                >
                  <Sparkles size={13} />
                  <span>{isSkeletonLoading ? 'Show Loaded Card' : 'Simulate Loading'}</span>
                </button>
              </div>

              <div className="max-w-lg p-6 bg-white rounded-2xl border border-slate-200 shadow-xs">
                {isSkeletonLoading ? (
                  <div className="flex gap-4">
                    <Skeleton className="w-16 h-16 rounded-xl shrink-0" />
                    <div className="flex-1 space-y-3 py-1">
                      <Skeleton className="h-4 rounded-full w-3/4" />
                      <Skeleton className="h-3.5 rounded-full w-1/2" />
                      <Skeleton className="h-3.5 rounded-full w-5/6" />
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-4 items-center"
                  >
                    <div className="w-16 h-16 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <Layers size={26} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-slate-900 text-sm">Loka UI Package v1.2</h4>
                        <Badge variant="success">Ready</Badge>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        All 15 primitives and design tokens loaded with zero layout shift.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="mb-24">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Composition Guidelines</h2>
          <p className="text-slate-500 mt-1">
            Best practices when assembling Loka primitives into application views
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 md:p-8 rounded-2xl bg-white/80 border border-emerald-200/90 shadow-xs">
            <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-sm mb-3">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>Do — Pair FormField with Input</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Always wrap text inputs inside <code className="font-mono">FormField</code> so labels,
              required indicators, and validation messages stay accessible and consistently spaced.
            </p>
            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 font-mono text-xs text-slate-700">
              {`<FormField label="Email" required error={err}>\n  <Input error={Boolean(err)} />\n</FormField>`}
            </div>
          </div>

          <div className="p-6 md:p-8 rounded-2xl bg-white/80 border border-red-200/90 shadow-xs">
            <div className="inline-flex items-center gap-2 text-red-700 font-bold text-sm mb-3">
              <XCircle size={18} className="text-red-600" />
              <span>Don’t — Mix Multiple Primary Buttons</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Avoid placing two <code className="font-mono">variant="primary"</code> buttons side by
              side. Pair one primary action with <code className="font-mono">outline</code> or{' '}
              <code className="font-mono">ghost</code> to preserve clear visual hierarchy.
            </p>
            <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 font-mono text-xs text-slate-700">
              {`<Button variant="outline">Cancel</Button>\n<Button variant="primary">Confirm</Button>`}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Props Reference</h2>
          <p className="text-slate-500 mt-1">
            Key TypeScript interfaces exported from <code className="font-mono">loka</code>
          </p>
        </div>

        <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-5">Component</th>
                  <th className="py-3.5 px-5">Prop</th>
                  <th className="py-3.5 px-5">Type</th>
                  <th className="py-3.5 px-5">Default</th>
                  <th className="py-3.5 px-5">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-xs">
                {PROPS_REFERENCE.map((row) => (
                  <tr
                    key={`${row.component}-${row.prop}`}
                    className="hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-bold text-slate-900">{row.component}</td>
                    <td className="py-3.5 px-5 font-mono text-blue-600 font-semibold">
                      {row.prop}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-slate-500 max-w-xs truncate">
                      {row.type}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-slate-400">{row.defaultValue}</td>
                    <td className="py-3.5 px-5 text-slate-600">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-200"
            >
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4">
                <Trash size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Remove Component Preset?</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                Are you sure you want to remove this saved preset? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" size="sm" onClick={() => setIsModalOpen(false)}>
                  Remove Preset
                </Button>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl shadow-lg border border-slate-200 p-4 flex items-center gap-3 w-80 pointer-events-auto"
            >
              {toast.type === 'success' && (
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check size={16} />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <X size={16} />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Bell size={16} />
                </div>
              )}
              <p className="text-sm font-medium text-slate-800">{toast.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

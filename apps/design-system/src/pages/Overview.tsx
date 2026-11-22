import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Palette,
  Zap,
  ShieldCheck,
  Search,
  Sliders,
  Terminal,
  Boxes,
  Compass,
  Activity,
} from 'lucide-react';
import { useOverviewPlayground } from '../hooks/useOverviewPlayground';

const SYSTEM_METRICS = [
  {
    value: '15',
    label: 'UI Primitives',
    detail: 'Composable, accessible React building blocks',
    icon: Boxes,
  },
  {
    value: '60+',
    label: 'Design Tokens',
    detail: 'Colors, fluid typography, elevation & motion',
    icon: Palette,
  },
  {
    value: 'WCAG AA',
    label: 'Accessibility',
    detail: 'Keyboard navigation & semantic ARIA roles',
    icon: ShieldCheck,
  },
];

const DESIGN_PRINCIPLES = [
  {
    title: 'Composable Primitives',
    description:
      'Every component is designed as a clean, unopinionated building block with predictable props, crisp slate surfaces, and balanced whitespace.',
  },
  {
    title: 'Tactile Motion',
    description:
      'Powered by GSAP and Framer Motion, transitions communicate spatial hierarchy and instant physical feedback without getting in the user’s way.',
  },
  {
    title: 'Framework & Project Agnostic',
    description:
      'Loka is built as a standalone UI library free of business-specific coupling, ready to drop into any modern React application.',
  },
  {
    title: 'Token-First Styling',
    description:
      'All visual properties reference semantic CSS variables and TypeScript token constants, making theming and brand adaptation effortless.',
  },
];

export default function Overview() {
  const {
    heroContainerRef,
    copiedCommand,
    copyInstallCommand,
    selectedAccent,
    setSelectedAccent,
    accentPresets,
    activeCategory,
    setActiveCategory,
    categories,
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
  } = useOverviewPlayground();

  return (
    <div ref={heroContainerRef} className="max-w-6xl mx-auto px-6 py-10 md:p-12 relative z-10">
      <section className="pt-2 pb-16 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <h1 className="loka-hero-animate text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-5">
            The foundation for your design system
          </h1>

          <p className="loka-hero-animate text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8">
            A set of beautifully designed, accessible React components and design tokens that you
            can compose, customize, and drop into any modern web application.
          </p>

          <div className="loka-hero-animate flex flex-wrap items-center gap-3.5">
            <Link
              to="/components"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Primitives</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/tokens"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/90 backdrop-blur-md text-slate-800 font-semibold border border-slate-200/90 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all"
            >
              <Palette size={18} className="text-blue-600" />
              <span>Design Tokens</span>
            </Link>

            <button
              type="button"
              onClick={copyInstallCommand}
              className="group inline-flex items-center gap-3 px-4 py-3.5 rounded-xl bg-blue-50/80 hover:bg-blue-100/80 text-blue-900 font-mono text-sm border border-blue-200/80 shadow-xs transition-all"
              title="Copy install command"
            >
              <Terminal size={15} className="text-blue-600 shrink-0" />
              <span className="font-semibold">npm i loka</span>
              <span className="p-1 rounded-md bg-white/80 text-blue-600 border border-blue-200/50 transition-colors">
                {copiedCommand ? (
                  <Check size={13} className="text-emerald-600" />
                ) : (
                  <Copy size={13} />
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 loka-hero-animate">
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-blue-100 shadow-[0_20px_50px_rgba(37,99,235,0.08)]">
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
              <div className="flex gap-1.5">
                {(['Primitives', 'Tokens', 'Motion'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setHeroChip(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      heroChip === tab
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-mono text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                loka/ui
              </span>
            </div>

            <AnimatePresence mode="wait">
              {heroChip === 'Primitives' && (
                <motion.div
                  key="primitives"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-900">Interactive Surface</span>
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-700">
                        Ready
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-4">
                      Accessible buttons, inputs, calendars, and overlays styled out of the box.
                    </p>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => triggerPreviewNotification('Primary button clicked')}
                        className="px-3.5 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold shadow-xs hover:bg-blue-700 transition-colors"
                      >
                        Primary Action
                      </motion.button>
                      <Link
                        to="/components"
                        className="px-3.5 py-2 rounded-lg bg-white text-slate-700 text-xs font-semibold border border-slate-200 hover:border-slate-300 transition-colors"
                      >
                        View All 15
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}

              {heroChip === 'Tokens' && (
                <motion.div
                  key="tokens"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-5 gap-2">
                    {['#eff6ff', '#93c5fd', '#3b82f6', '#2563eb', '#1d4ed8'].map((hex) => (
                      <div key={hex} className="space-y-1.5 text-center">
                        <div
                          className="w-full aspect-square rounded-xl border border-black/5 shadow-xs"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="block text-[10px] font-mono text-slate-500">{hex}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {heroChip === 'Motion' && (
                <motion.div
                  key="motion"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70"
                >
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-slate-900">Spring Curve</span>
                    <code className="text-[11px] font-mono text-blue-600">
                      cubic-bezier(0.16, 1, 0.3, 1)
                    </code>
                  </div>
                  <div className="w-full bg-white h-12 rounded-xl border border-slate-200 relative overflow-hidden p-1.5 flex items-center">
                    <motion.div
                      animate={{ x: [0, 160, 0] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-sky-400 shadow-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="loka-hero-animate grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20">
        {SYSTEM_METRICS.map((metric) => {
          const IconComponent = metric.icon;
          return (
            <motion.div
              key={metric.label}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-[var(--shadow-sm)] hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black tracking-tight text-slate-900">
                  {metric.value}
                </span>
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                  <IconComponent size={20} />
                </div>
              </div>
              <div className="font-bold text-slate-900 text-sm mb-1">{metric.label}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{metric.detail}</p>
            </motion.div>
          );
        })}
      </section>

      <section className="mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Experience Loka Live
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-md">
            Test tokens, spring micro-interactions, and accessible state machines directly inside
            the canvas below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200/90 shadow-[var(--shadow-sm)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                    <Palette size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Live Semantic Token Engine</h3>
                    <p className="text-xs text-slate-500">
                      Switch active brand & semantic tokens in real time
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-mono text-xs border border-slate-200">
                  {selectedAccent.token}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-6">
                {accentPresets.map((preset) => {
                  const isSelected = preset.id === selectedAccent.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedAccent(preset)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm scale-[1.02]'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/40"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                layout
                className="p-6 rounded-2xl border bg-slate-50/70 transition-colors"
                style={{ borderColor: selectedAccent.ring }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: selectedAccent.softBg,
                      color: selectedAccent.hex,
                    }}
                  >
                    <Activity size={13} />
                    Token Preview Surface
                  </span>
                  <span className="font-mono text-xs text-slate-400">{selectedAccent.hex}</span>
                </div>

                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Adaptive Surface & Focus Rings
                </h4>
                <p className="text-sm text-slate-600 mb-6">
                  Semantic tokens propagate automatically across badges, status indicators, and
                  interactive action triggers without manual overrides.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={() =>
                        triggerPreviewNotification(`Applied token ${selectedAccent.token}`)
                      }
                      className="px-4 py-2 rounded-xl text-white text-xs font-semibold shadow-sm transition-colors"
                      style={{ backgroundColor: selectedAccent.hex }}
                    >
                      Trigger Token Action
                    </motion.button>
                    <Link
                      to="/tokens"
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                    >
                      <span>All 60+ Tokens</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200/90 shadow-[var(--shadow-sm)] flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                    <Zap size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Spring Physics Lab</h3>
                    <p className="text-xs text-slate-500">Tactile response & state feedback</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
                {(['primary', 'secondary', 'outline'] as const).map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setButtonVariant(variant)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                      buttonVariant === variant
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>

              <div className="h-36 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center p-4 relative">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  type="button"
                  onClick={() =>
                    triggerPreviewNotification(`Dispatched ${buttonVariant} interaction`)
                  }
                  className={`px-6 py-3 rounded-xl font-semibold text-sm transition-colors flex items-center gap-2 ${
                    buttonVariant === 'primary'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700'
                      : buttonVariant === 'secondary'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100'
                        : 'bg-white text-slate-800 border-2 border-slate-300 hover:border-blue-600 hover:text-blue-600'
                  }`}
                >
                  <span>Click to Test Spring ({buttonVariant})</span>
                </motion.button>

                <AnimatePresence>
                  {previewNotification && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute bottom-3 px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-medium shadow-md flex items-center gap-1.5"
                    >
                      <Check size={12} className="text-white" />
                      <span>{previewNotification}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end text-xs text-slate-500">
              <Link
                to="/components"
                className="font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
              >
                <span>Button Docs</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200/90 shadow-[var(--shadow-sm)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                  <Sliders size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Accessible Micro-States</h3>
                  <p className="text-xs text-slate-500">ARIA state synchronization & keyboard focus</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-slate-900">Interactive Focus Ring</div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5">
                      aria-checked="{String(realtimeQueueToggle)}"
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={realtimeQueueToggle}
                    onClick={() => setRealtimeQueueToggle((prev) => !prev)}
                    className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors ${
                      realtimeQueueToggle ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className={`bg-white w-5 h-5 rounded-full shadow-sm ${
                        realtimeQueueToggle ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-slate-900">Prefer Reduced Motion</div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5">
                      aria-checked="{String(reducedMotionToggle)}"
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reducedMotionToggle}
                    onClick={() => setReducedMotionToggle((prev) => !prev)}
                    className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors ${
                      reducedMotionToggle ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className={`bg-white w-5 h-5 rounded-full shadow-sm ${
                        reducedMotionToggle ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200/90 shadow-[var(--shadow-sm)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                  <Compass size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">
                    Interactive Primitive Directory
                  </h3>
                  <p className="text-xs text-slate-500">
                    Filter all 15 Loka UI primitives by category
                  </p>
                </div>
              </div>

              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter primitives..."
                  className="pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all w-full sm:w-48"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
              {filteredPrimitives.map((item) => (
                <Link
                  key={item.name}
                  to="/components"
                  className="group p-3 rounded-xl bg-slate-50/80 hover:bg-blue-50/60 border border-slate-200/80 hover:border-blue-200 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </span>
                    <ArrowRight
                      size={12}
                      className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-snug">
                    {item.description}
                  </p>
                </Link>
              ))}
              {filteredPrimitives.length === 0 && (
                <div className="col-span-full py-8 text-center text-xs text-slate-400">
                  No primitives match "{searchQuery}". Try another keyword.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-24">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Design Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DESIGN_PRINCIPLES.map((principle) => (
            <div
              key={principle.title}
              className="p-8 rounded-3xl bg-white/75 backdrop-blur-md border border-slate-200/80 shadow-[var(--shadow-sm)] hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-3">{principle.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{principle.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-blue-600 via-blue-600 to-sky-500 text-white relative overflow-hidden shadow-xl shadow-blue-600/15">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-3">
                Built with Loka: Venu
              </h2>
              <p className="text-blue-50 text-sm md:text-base leading-relaxed">
                See how Loka’s components and tokens come together in a live production application
                powering event discovery, interactive seat maps, and instant digital tickets.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="https://venu.yossyadirta.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-blue-600 hover:bg-blue-50 font-bold text-sm shadow-lg transition-all"
              >
                <span>Open Venu App</span>
                <ArrowUpRight size={18} />
              </a>
              <Link
                to="/components"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-blue-700/40 hover:bg-blue-700/60 text-white font-semibold text-sm border border-white/25 transition-all"
              >
                <span>Browse Components</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

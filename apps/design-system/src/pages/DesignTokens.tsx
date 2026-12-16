import { motion, AnimatePresence } from 'framer-motion';
import {
  Type,
  Palette,
  Move,
  Layers,
  Grid,
  User,
  Search,
  Home,
  Settings,
  Bell,
  Mail,
  Star,
  Heart,
  Menu,
  X,
  Check,
  ArrowRight,
  ChevronRight,
  Download,
  Upload,
  Camera,
  Calendar,
  Clock,
  CreditCard,
  DollarSign,
  Filter,
  Image,
  MapPin,
  Phone,
  Trash,
  Play,
  Pause,
  Power,
  Send,
  Share,
  Sun,
  Moon,
  Link,
  Lock,
  Eye,
  Copy,
  RotateCcw,
} from 'lucide-react';
import {
  useDesignTokens,
  COLOR_PALETTES,
  TYPOGRAPHY_SCALE,
  RADIUS_TOKENS,
  SPACING_TOKENS,
  EASING_TOKENS,
  type PaletteGroup,
  type ColorCopyFormat,
} from '../hooks/useDesignTokens';

const ICON_CATALOG = [
  { name: 'Palette', component: Palette },
  { name: 'Type', component: Type },
  { name: 'Move', component: Move },
  { name: 'Layers', component: Layers },
  { name: 'Grid', component: Grid },
  { name: 'Search', component: Search },
  { name: 'Calendar', component: Calendar },
  { name: 'Clock', component: Clock },
  { name: 'MapPin', component: MapPin },
  { name: 'CreditCard', component: CreditCard },
  { name: 'DollarSign', component: DollarSign },
  { name: 'Filter', component: Filter },
  { name: 'User', component: User },
  { name: 'Home', component: Home },
  { name: 'Settings', component: Settings },
  { name: 'Bell', component: Bell },
  { name: 'Mail', component: Mail },
  { name: 'Star', component: Star },
  { name: 'Heart', component: Heart },
  { name: 'Check', component: Check },
  { name: 'ArrowRight', component: ArrowRight },
  { name: 'ChevronRight', component: ChevronRight },
  { name: 'Download', component: Download },
  { name: 'Upload', component: Upload },
  { name: 'Camera', component: Camera },
  { name: 'Image', component: Image },
  { name: 'Phone', component: Phone },
  { name: 'Trash', component: Trash },
  { name: 'Play', component: Play },
  { name: 'Pause', component: Pause },
  { name: 'Power', component: Power },
  { name: 'Send', component: Send },
  { name: 'Share', component: Share },
  { name: 'Sun', component: Sun },
  { name: 'Moon', component: Moon },
  { name: 'Link', component: Link },
  { name: 'Lock', component: Lock },
  { name: 'Eye', component: Eye },
  { name: 'Menu', component: Menu },
  { name: 'X', component: X },
];

const ICON_NAMES = ICON_CATALOG.map((item) => item.name);

function ColorPaletteCard({
  palette,
  copyFormat,
  copiedToken,
  onCopy,
}: {
  palette: PaletteGroup;
  copyFormat: ColorCopyFormat;
  copiedToken: string | null;
  onCopy: (val: string, label?: string) => void;
}) {
  return (
    <div className="mb-8 p-6 md:p-8 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-[var(--shadow-sm)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 rounded-lg shadow-sm border border-black/10 shrink-0"
            style={{ backgroundColor: palette.baseHex }}
          />
          <div>
            <h3 className="font-bold text-slate-900 text-lg leading-tight">{palette.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{palette.description}</p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-slate-400">Click swatch to copy</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
        {palette.swatches.map((swatch) => {
          const targetValue = copyFormat === 'hex' ? swatch.hex : swatch.cssVar;
          const isCopied = copiedToken === targetValue;
          return (
            <motion.button
              key={swatch.weight}
              type="button"
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onCopy(targetValue)}
              className="group text-left focus:outline-none"
            >
              <div
                className="w-full aspect-square rounded-xl shadow-sm border border-black/5 mb-2 relative flex flex-col justify-between p-2 transition-shadow group-hover:shadow-md"
                style={{ backgroundColor: swatch.hex }}
              >
                <div className="flex justify-end">
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      swatch.darkText ? 'bg-black/10 text-slate-800' : 'bg-white/20 text-white'
                    }`}
                  >
                    {swatch.contrast}
                  </span>
                </div>

                <div className="flex items-center justify-center">
                  {isCopied ? (
                    <span
                      className={`p-1.5 rounded-full ${
                        swatch.darkText ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
                      } shadow-sm`}
                    >
                      <Check size={12} />
                    </span>
                  ) : (
                    <span
                      className={`opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full ${
                        swatch.darkText ? 'bg-black/10 text-slate-900' : 'bg-white/20 text-white'
                      }`}
                    >
                      <Copy size={11} />
                    </span>
                  )}
                </div>
              </div>

              <div className="px-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">{swatch.weight}</span>
                </div>
                <div className="text-[11px] font-mono text-slate-400 group-hover:text-blue-600 transition-colors truncate">
                  {swatch.hex}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default function DesignTokens() {
  const {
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
  } = useDesignTokens(ICON_NAMES);

  const visibleIcons = ICON_CATALOG.filter((item) => filteredIconNames.includes(item.name));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:p-12 relative z-10">
      <AnimatePresence>
        {copiedToken && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-mono shadow-xl border border-slate-700 flex items-center gap-2"
          >
            <Check size={14} className="text-emerald-400" />
            <span>Copied: {copiedToken}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">
          Design Tokens
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed">
          The foundational visual variables of Loka. Click any color swatch, shadow, radius, easing
          curve, or icon below to copy its token directly into your clipboard.
        </p>
      </header>

      <section className="mb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600 shadow-sm border border-blue-200">
              <Palette size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Colors</h2>
              <p className="text-sm text-slate-500">
                Semantic 10-step scales with WCAG contrast verification badges
              </p>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-200/70 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setCopyFormat('hex')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                copyFormat === 'hex'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Copy HEX (#3b82f6)
            </button>
            <button
              type="button"
              onClick={() => setCopyFormat('cssVar')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                copyFormat === 'cssVar'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Copy CSS Var
            </button>
          </div>
        </div>

        {COLOR_PALETTES.map((palette) => (
          <ColorPaletteCard
            key={palette.name}
            palette={palette}
            copyFormat={copyFormat}
            copiedToken={copiedToken}
            onCopy={copyToClipboard}
          />
        ))}
      </section>

      <section className="mb-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg text-purple-600 shadow-sm border border-purple-200">
              <Type size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Fluid Typography</h2>
              <p className="text-sm text-slate-500">
                Responsive <code className="font-mono">clamp()</code> scale for smooth viewport
                interpolation
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Pangram', text: 'Sphinx of black quartz, judge my vow' },
              { label: 'Editorial', text: 'The foundation for your design system' },
              { label: 'Numerals', text: '0123456789 · $140.00 · 60fps' },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPreviewText(preset.text)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  previewText === preset.text
                    ? 'bg-purple-50 border-purple-300 text-purple-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {preset.label}
              </button>
            ))}
            <input
              type="text"
              value={previewText}
              onChange={(e) => setPreviewText(e.target.value)}
              placeholder="Type to preview..."
              className="px-3.5 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 w-full sm:w-56 shadow-sm transition-all"
            />
          </div>
        </div>

        <div className="space-y-6 p-6 md:p-8 rounded-2xl border border-slate-200 bg-white/75 backdrop-blur-md shadow-[var(--shadow-glass)]">
          {TYPOGRAPHY_SCALE.map((row, index) => (
            <div
              key={row.variant}
              className={`grid grid-cols-1 md:grid-cols-[180px_1fr] items-baseline gap-4 ${
                index < TYPOGRAPHY_SCALE.length - 1 ? 'border-b border-slate-200/80 pb-6' : ''
              }`}
            >
              <div>
                <div className="text-slate-900 text-sm font-bold">{row.variant}</div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(row.sizeSpec)}
                  className="text-[11px] font-mono text-blue-600 hover:underline mt-0.5 block"
                >
                  {row.sizeSpec}
                </button>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  tracking: {row.tracking} · {row.weight}
                </div>
              </div>
              <div className={`${row.className} truncate`}>{previewText}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600 shadow-sm border border-emerald-200">
            <Layers size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Elevations & Layering</h2>
            <p className="text-sm text-slate-500">
              Ambient drop shadows and isometric z-index stacking context
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Drop Shadows</h3>
            <div className="space-y-4">
              {[
                {
                  label: 'Cards & Buttons',
                  token: 'var(--shadow-sm)',
                  shadowClass: 'shadow-[var(--shadow-sm)]',
                },
                {
                  label: 'Dropdowns & Popovers',
                  token: 'var(--shadow-md)',
                  shadowClass: 'shadow-[var(--shadow-md)]',
                },
                {
                  label: 'Modals & Dialogs',
                  token: 'var(--shadow-lg)',
                  shadowClass: 'shadow-[var(--shadow-lg)]',
                },
                {
                  label: 'Glass Surfaces',
                  token: 'var(--shadow-glass)',
                  shadowClass: 'shadow-[var(--shadow-glass)]',
                },
              ].map((item) => (
                <button
                  key={item.token}
                  type="button"
                  onClick={() => copyToClipboard(item.token)}
                  className={`w-full h-20 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 flex items-center justify-between px-6 ${item.shadowClass} transition-all group`}
                >
                  <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {item.label}
                  </span>
                  <code className="text-slate-500 group-hover:text-blue-600 text-xs bg-slate-50 group-hover:bg-blue-50 px-2.5 py-1 rounded-md border border-slate-200/80 font-mono transition-colors">
                    {item.token}
                  </code>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Z-Index Stack</h3>
              <span className="text-xs font-mono text-slate-500">
                {activeZLayer || 'Hover a layer to inspect'}
              </span>
            </div>
            <div className="h-full min-h-[320px] bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-center p-12 relative overflow-hidden">
              <div className="relative w-60 h-60 rotate-[-15deg] skew-x-[20deg] scale-90 origin-center transition-transform hover:rotate-[-5deg] hover:skew-x-[10deg] duration-500 ease-out">
                <div
                  onMouseEnter={() => setActiveZLayer('z-0 · Base Canvas & Cards')}
                  onClick={() => copyToClipboard('z-0')}
                  className="absolute inset-0 bg-slate-200/85 border border-slate-300 rounded-xl shadow-sm flex items-end justify-end p-4 transition-transform duration-500 cursor-pointer"
                >
                  <code className="text-xs text-slate-600 font-semibold bg-white/70 px-2 py-1 rounded">
                    z-0
                  </code>
                </div>
                <div
                  onMouseEnter={() => setActiveZLayer('z-10 · Sticky Headers & Dropdowns')}
                  onClick={() => copyToClipboard('z-10')}
                  className="absolute inset-0 bg-blue-100/85 backdrop-blur-md border border-blue-200 rounded-xl shadow-md -translate-y-8 translate-x-8 flex items-end justify-end p-4 transition-transform duration-500 hover:-translate-y-12 hover:translate-x-12 cursor-pointer"
                >
                  <code className="text-xs text-blue-600 font-semibold bg-white/70 px-2 py-1 rounded">
                    z-10
                  </code>
                </div>
                <div
                  onMouseEnter={() => setActiveZLayer('z-40 · Modal Overlays & Drawers')}
                  onClick={() => copyToClipboard('z-40')}
                  className="absolute inset-0 bg-purple-100/85 backdrop-blur-md border border-purple-200 rounded-xl shadow-lg -translate-y-16 translate-x-16 flex items-end justify-end p-4 transition-transform duration-500 hover:-translate-y-24 hover:translate-x-24 cursor-pointer"
                >
                  <code className="text-xs text-purple-600 font-semibold bg-white/70 px-2 py-1 rounded">
                    z-40
                  </code>
                </div>
                <div
                  onMouseEnter={() => setActiveZLayer('z-50 · Floating Toasts & Tooltips')}
                  onClick={() => copyToClipboard('z-50')}
                  className="absolute inset-0 bg-emerald-100/90 backdrop-blur-md border border-emerald-200 rounded-xl shadow-xl -translate-y-24 translate-x-24 flex items-end justify-end p-4 transition-transform duration-500 hover:-translate-y-36 hover:translate-x-36 cursor-pointer"
                >
                  <code className="text-xs text-emerald-600 font-semibold bg-white/70 px-2 py-1 rounded">
                    z-50
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600 shadow-sm border border-indigo-200">
            <Grid size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Spacing & Radius</h2>
            <p className="text-sm text-slate-500">
              4px-base spatial rhythm and Loka geometric border radii
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200 shadow-[var(--shadow-sm)]">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Spacing Scale</h3>
            <div className="space-y-3.5">
              {SPACING_TOKENS.map((item) => (
                <button
                  key={item.token}
                  type="button"
                  onClick={() => copyToClipboard(`${item.px}px`)}
                  className="w-full flex items-center gap-4 group text-left"
                >
                  <div className="w-16 text-xs font-mono text-slate-400 group-hover:text-blue-600">
                    {item.token}
                  </div>
                  <div className="w-10 text-xs font-semibold text-slate-700 text-right">
                    {item.px}px
                  </div>
                  <div
                    className="h-7 bg-blue-100 border border-blue-200 rounded-md transition-all group-hover:bg-blue-500"
                    style={{ width: item.px * 2.5 }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Loka Border Radius</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {RADIUS_TOKENS.map((rad) => (
                <button
                  key={rad.name}
                  type="button"
                  onClick={() => copyToClipboard(`rounded-${rad.name}`)}
                  className={`p-4 h-24 bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 ${rad.className} flex flex-col items-center justify-center transition-all group`}
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600">
                    {rad.name}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 mt-0.5">{rad.px}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg text-orange-600 shadow-sm border border-orange-200">
              <Move size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Motion & Easing</h2>
              <p className="text-sm text-slate-500">
                Hover over any track or replay all curves to compare acceleration profiles
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={replayMotion}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-slate-700 hover:text-blue-600 shadow-sm transition-all self-start sm:self-auto"
          >
            <RotateCcw size={14} />
            <span>Replay All Curves</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EASING_TOKENS.map((curve) => (
            <div
              key={curve.name}
              className="p-6 rounded-2xl border border-slate-200 bg-white/75 backdrop-blur-md shadow-[var(--shadow-sm)] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-slate-900">{curve.name}</span>
                  <span className="text-xs font-mono text-slate-400">{curve.duration}</span>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(curve.token)}
                  className="w-full text-left mb-4 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-[11px] font-mono text-slate-600 hover:text-blue-600 truncate transition-colors"
                >
                  {curve.token}
                </button>

                <div className="flex items-center gap-4 mb-4">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-200/80 p-2 shrink-0"
                  >
                    <line
                      x1="10"
                      y1="90"
                      x2="90"
                      y2="10"
                      stroke="#e2e8f0"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <path
                      d={curve.svgPath}
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <p className="text-xs text-slate-500 leading-relaxed">{curve.usage}</p>
                </div>
              </div>

              <div className="w-full bg-slate-100 h-12 rounded-xl border border-slate-200 relative overflow-hidden p-1.5">
                <div
                  key={motionKey}
                  className={`w-9 h-9 ${curve.color} rounded-lg absolute left-1.5 top-1.5 transition-all duration-500 group-hover:left-[calc(100%-2.6rem)] shadow-sm`}
                  style={{ transitionTimingFunction: curve.token }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-pink-100 rounded-lg text-pink-600 shadow-sm border border-pink-200">
              <Grid size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Iconography</h2>
              <p className="text-sm text-slate-500">
                Click any Lucide icon to copy its JSX component tag
              </p>
            </div>
          </div>

          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={iconSearch}
              onChange={(e) => setIconSearch(e.target.value)}
              placeholder="Search 40 icons..."
              className="pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 w-full sm:w-56 shadow-sm"
            />
          </div>
        </div>

        <div className="p-6 md:p-8 rounded-2xl border border-slate-200 bg-white/75 backdrop-blur-md shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-3">
            {visibleIcons.map(({ name, component: Icon }) => {
              const snippet = `<${name} size={20} />`;
              const isCopied = copiedToken === snippet;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => copyToClipboard(snippet)}
                  className={`p-3 flex flex-col items-center justify-center gap-2 rounded-xl border transition-all cursor-pointer group ${
                    isCopied
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-100 bg-slate-50/80 text-slate-600 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200'
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.75}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span
                    className={`text-[10px] font-medium truncate w-full text-center ${
                      isCopied ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'
                    }`}
                  >
                    {isCopied ? 'Copied!' : name}
                  </span>
                </button>
              );
            })}
          </div>
          {visibleIcons.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-400">
              No icons found matching "{iconSearch}"
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

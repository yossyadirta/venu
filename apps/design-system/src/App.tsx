import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Compass, Palette, Boxes } from 'lucide-react';
import Overview from './pages/Overview';
import DesignTokens from './pages/DesignTokens';
import ComponentsShowcase from './pages/ComponentsShowcase';
import { useShellNavigation } from './hooks/useShellNavigation';

function LokaMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 64 64" fill="none" className="shrink-0">
      <defs>
        <linearGradient id="sidebar-loka-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#E0F2FE" />
          <stop offset="100%" stop-color="#DBEAFE" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#sidebar-loka-bg)" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#93C5FD" strokeOpacity="0.7" strokeWidth="1.5" />
      <path
        d="M18 16C18 13.7909 19.7909 12 22 12H27C29.2091 12 31 13.7909 31 16V39H46C48.2091 39 50 40.7909 50 43V48C50 50.2091 48.2091 52 46 52H22C19.7909 52 18 50.2091 18 48V16Z"
        fill="#007CFF"
      />
      <rect x="36" y="14" width="14" height="14" rx="4.5" fill="#60A5FA" />
      <circle cx="43" cy="21" r="2.5" fill="#FFFFFF" />
    </svg>
  );
}

function getNavIcon(path: string) {
  if (path === '/') return Compass;
  if (path === '/tokens') return Palette;
  return Boxes;
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { navigationGroups } = useShellNavigation();

  return (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="p-6 border-b border-slate-200/60 flex items-center">
          <NavLink to="/" onClick={onNavigate} className="flex items-center gap-3 group">
            <LokaMark />
            <span className="text-xl font-black uppercase tracking-[0.25em] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
              LOKA
            </span>
          </NavLink>
        </div>

        <nav className="py-5 px-3 space-y-6">
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {group.title}
              </div>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = getNavIcon(item.path);
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          `group flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all ${
                            isActive
                              ? 'bg-blue-600 text-white font-semibold shadow-sm shadow-blue-600/20'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-medium'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <Icon
                              size={16}
                              className={
                                isActive
                                  ? 'text-white'
                                  : 'text-slate-400 group-hover:text-blue-600 transition-colors'
                              }
                            />
                            <span>{item.label}</span>
                          </>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200/70">
        <a
          href="https://venu.yossyadirta.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-blue-50/80 hover:bg-blue-100/80 text-blue-700 border border-blue-200/60 text-xs font-semibold transition-all"
        >
          <span>Showcase: Venu App</span>
          <ArrowUpRight size={14} className="text-blue-500" />
        </a>
      </div>
    </div>
  );
}

function AppShell() {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu, mainScrollRef } =
    useShellNavigation();

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#f8fafc] text-slate-900 font-sans overflow-hidden">
      <header className="md:hidden flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-white/85 backdrop-blur-xl z-30">
        <NavLink to="/" className="flex items-center gap-2.5">
          <LokaMark />
          <span className="text-base font-black uppercase tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
            LOKA
          </span>
        </NavLink>
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200/80 transition-colors"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <aside className="hidden md:flex w-64 shrink-0 border-r border-slate-200 bg-white/70 backdrop-blur-xl flex-col z-20">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className="fixed inset-y-0 left-0 w-72 bg-white border-r border-slate-200 z-50 md:hidden shadow-2xl"
            >
              <SidebarContent onNavigate={closeMobileMenu} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main ref={mainScrollRef} className="flex-1 overflow-y-auto relative bg-[#f8fafc]">
        <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-blue-100/50 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />

        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/tokens" element={<DesignTokens />} />
          <Route path="/components" element={<ComponentsShowcase />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;

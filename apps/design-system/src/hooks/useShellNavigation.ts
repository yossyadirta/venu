import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export interface NavItem {
  label: string;
  path: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAVIGATION_GROUPS: NavGroup[] = [
  {
    title: 'Index',
    items: [{ label: 'Overview', path: '/' }],
  },
  {
    title: 'Foundation',
    items: [{ label: 'Design Tokens', path: '/tokens' }],
  },
  {
    title: 'Components',
    items: [{ label: 'Primitives', path: '/components' }],
  },
];

export function useShellNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const mainScrollRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return {
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    currentPath: location.pathname,
    mainScrollRef,
    navigationGroups: NAVIGATION_GROUPS,
  };
}

import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronDown, House, Info, Mail, Menu, Rocket, X } from 'lucide-react';

const internshipItems = [
  { label: 'Winter Internship 2026', detail: 'Current program', href: '/internships/winter-2026' },
  { label: '45-Day Summer Internship', detail: 'Our first program · Completed', href: '/internships/summer-45-day' },
];

export default function Navbar({ pathname, onNavigate }) {
  const [internshipOpen, setInternshipOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  // Normalize pathname (remove trailing slash, handle null)
  const normalizedPath = (pathname || '/').replace(/\/$/, '') || '/';
  const isDarkHeader = ['/', '/register', '/about', '/contact', '/csfadmin', '/speakers', '/internships/winter-2026', '/internships/summer-45-day', '/agenda'].some(
    (p) => normalizedPath === p || normalizedPath.startsWith(p + '/')
  );

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setInternshipOpen(false);
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setInternshipOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setInternshipOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const goTo = (path) => {
    onNavigate(path);
    setInternshipOpen(false);
    setMobileOpen(false);
  };

  const linkClass = (isActive = false) =>
    `inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
      isActive ? 'bg-sky-500 text-white shadow-[0_0_22px_rgba(14,165,233,.28)]' : 'text-slate-300 hover:bg-white/[.06] hover:text-white'
    }`;
  const mobileLinkClass = `w-full rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
    isDarkHeader ? 'text-slate-300 hover:text-white hover:bg-white/5' : 'text-slate-700 hover:text-cyan-800'
  }`;

  const internshipMenu = (
    <div className="absolute left-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-1.5rem)] rounded-xl border border-slate-700 bg-[#0b1220] p-1.5 shadow-xl shadow-black/40">
      {internshipItems.map((item, index) => (
        <React.Fragment key={item.href}>
          {index === 1 && <div className="my-1.5 h-px bg-slate-800" />}
          <button
            type="button"
            onClick={() => goTo(item.href)}
            className="flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/[0.04]"
          >
            <span className="text-sm font-medium text-slate-100">{item.label}</span>
            <span className="shrink-0 pt-0.5 text-[11px] text-slate-500">{item.detail}</span>
          </button>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-slate-800/80 bg-[#06162a]/95 shadow-lg shadow-black/10 backdrop-blur-xl supports-[backdrop-filter]:bg-[#06162a]/90">
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="mx-auto flex h-[56px] w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-3 sm:px-6 lg:px-8"
      >
        {/* Brand — single group, allows shrink, never overflows */}
        <button
          type="button"
          onClick={() => goTo('/')}
          className="flex min-w-0 flex-1 items-center gap-2 text-left sm:flex-none sm:gap-3"
          aria-label="Cyber Shakti Foundation home"
        >
          <img
            src="/logo.png"
            alt="Cyber Shakti Foundation"
            className="h-8 w-auto max-w-[110px] shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:max-w-[150px] md:h-14"
          />
          <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-white/80 sm:block sm:h-12 md:h-14" />
          <img
            src="/cybersecurity_council_logo.png"
            alt="Cybersecurity Council"
            className="hidden h-7 w-auto max-w-[80px] shrink-0 object-contain sm:block sm:h-10 sm:max-w-[110px] md:h-11"
          />
          {/* Tiny fallback mark for very narrow screens */}
          <span className="sm:hidden text-[10px] font-bold uppercase tracking-wide text-slate-400">Cyber Council</span>
        </button>

        {/* Desktop nav — unified everywhere, pill group */}
        <div className="hidden items-center gap-1 rounded-full border border-slate-700/70 bg-[#121a2a]/95 p-1.5 shadow-lg shadow-black/20 md:flex">
          <button type="button" onClick={() => goTo('/')} className={linkClass(normalizedPath === '/')}>
            <House className="h-4 w-4" />
            Home
          </button>
          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={internshipOpen}
              onClick={() => setInternshipOpen((open) => !open)}
              className={linkClass(normalizedPath === '/internships/winter-2026' || normalizedPath === '/internships/summer-45-day')}
            >
              <Rocket className="h-4 w-4" />
              Internship
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${internshipOpen ? 'rotate-180' : ''}`} />
            </button>
            {internshipOpen && internshipMenu}
          </div>
          <button type="button" onClick={() => goTo('/agenda')} className={linkClass(normalizedPath === '/agenda')}>
            <CalendarDays className="h-4 w-4" />
            Agenda
          </button>
          <button type="button" onClick={() => goTo('/about')} className={linkClass(normalizedPath === '/about')}>
            <Info className="h-4 w-4" />
            About
          </button>
          <button type="button" onClick={() => goTo('/contact')} className={linkClass(normalizedPath === '/contact')}>
            <Mail className="h-4 w-4" />
            Contact
          </button>
        </div>

        {/* Mobile controls — always visible below md, never overflows */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors ${
              isDarkHeader ? 'border-slate-600 text-slate-200 hover:text-white' : 'border-slate-300 text-slate-600 hover:text-cyan-800'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile panel — positioned relative to viewport via nav, full-width with safe insets */}
        {mobileOpen && (
          <div className="absolute inset-x-3 top-[calc(100%+0.5rem)] rounded-xl border border-slate-800 bg-[#090e1a] p-2 shadow-xl md:hidden">
            <button type="button" onClick={() => goTo('/')} className={mobileLinkClass}>
              Home
            </button>
            <button
              type="button"
              onClick={() => setInternshipOpen((open) => !open)}
              className={`flex w-full items-center justify-between ${mobileLinkClass}`}
            >
              Explore Internship <ChevronDown className={`h-4 w-4 transition-transform ${internshipOpen ? 'rotate-180' : ''}`} />
            </button>
            {internshipOpen && (
              <div className="mb-1 ml-3 border-l border-slate-700 pl-2">
                {internshipItems.map((item) => (
                  <button key={item.href} type="button" onClick={() => goTo(item.href)} className={`block w-full ${mobileLinkClass}`}>
                    <span className="block text-left">{item.label}</span>
                    <span className="block text-left text-xs text-slate-500">{item.detail}</span>
                  </button>
                ))}
              </div>
            )}
            <button type="button" onClick={() => goTo('/agenda')} className={mobileLinkClass}>
              Agenda
            </button>
            <button type="button" onClick={() => goTo('/about')} className={mobileLinkClass}>
              About us
            </button>
            <button type="button" onClick={() => goTo('/contact')} className={mobileLinkClass}>
              Contact us
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

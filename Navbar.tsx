import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
}

export function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#DFD9CE]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#171917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#466E51] rounded-sm"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#466E51] rounded-sm ${
                  isActive ? 'text-[#171917]' : 'text-[#595E5A] hover:text-[#171917]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100 bg-[#171917]' : 'scale-x-0 bg-[#BD687A]'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Direct Resume PDF Link + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.resumePdfUrl}
            download={PROFILE.resumeDownloadName}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] bg-[#171917] hover:bg-[#466E51] rounded-none transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#466E51]"
          >
            <span>Resume PDF</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#DFD9CE] bg-white text-[#171917] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tri-tone scroll progress hairline */}
      <div className="h-[3px] w-full bg-[#ECE7DC] overflow-hidden" aria-hidden="true">
        <div
          className="h-full origin-left transition-transform duration-75"
          style={{
            transform: `scaleX(${Math.min(Math.max(scrollProgress, 0), 1)})`,
            background: 'linear-gradient(90deg, #578263 0%, #C97587 50%, #588BB0 100%)',
          }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFD9CE] bg-[#FAF7F2] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-center justify-between min-h-[44px] px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D3E5D8] text-[#171917]'
                      : 'text-[#595E5A] hover:bg-[#F3EFE7] hover:text-[#171917]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#595E5A]">{isActive ? 'Current' : ''}</span>
                </a>
              );
            })}
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeDownloadName}
              onClick={() => setMobileOpen(false)}
              className="mt-2 min-h-[44px] w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#171917] hover:bg-[#466E51] transition-colors"
            >
              <span>Download Resume PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

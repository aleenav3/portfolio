import { ArrowUp } from 'lucide-react';

interface ScrollNavRailProps {
  showBackToTop: boolean;
}

export function ScrollNavRail({ showBackToTop }: ScrollNavRailProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!showBackToTop) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#171917] text-[#FAF7F2] text-xs font-semibold tracking-wide shadow-md hover:bg-[#466E51] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#466E51]"
    >
      <ArrowUp className="w-4 h-4" />
      <span className="whitespace-nowrap">Back to top</span>
    </button>
  );
}

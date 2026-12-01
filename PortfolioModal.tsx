import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PortfolioItem, TONE_STYLES } from '../data/portfolioData';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const tone = TONE_STYLES[item.tone];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171917]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#FAF7F2] border-2 border-[#171917] shadow-[8px_8px_0px_#171917] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-[#171917]">
          <div>
            <p className={`text-xs font-semibold ${tone.ink}`}>{item.subtitle}</p>
            <h3 id="portfolio-modal-title" className="font-display text-2xl font-semibold text-[#171917]">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#171917] bg-white text-[#171917] hover:bg-[#F6D6DD] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          {item.imageUrl && (
            <div
              className={`overflow-hidden border border-[#171917] ${
                item.imageFit === 'contain'
                  ? 'bg-white p-8 flex items-center justify-center h-56'
                  : 'h-64 sm:h-72 bg-[#EFECE5]'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={item.imageAlt || item.title}
                referrerPolicy="no-referrer"
                className={
                  item.imageFit === 'contain'
                    ? 'max-h-full max-w-full object-contain'
                    : 'w-full h-full object-cover'
                }
              />
            </div>
          )}

          <div className={`p-4 border border-[#171917] ${tone.tintBg}`}>
            <p className="text-sm text-[#171917] leading-relaxed">{item.summary}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wide text-[#595E5A] mb-2.5">
              What I did
            </h4>
            <ul className="space-y-2 text-sm text-[#171917]">
              {item.deliverables.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 shrink-0"
                    style={{ backgroundColor: tone.swatch }}
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#DFD9CE]">
            <p className="text-xs text-[#595E5A]">
              <span className="font-semibold text-[#171917]">Skills used: </span>
              {item.tools.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

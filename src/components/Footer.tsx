import React from 'react';

interface FooterProps {
  onOpenConsultation: () => void;
  onNavigate: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation, onNavigate }) => {
  const handleNav = (id: string, sectionId?: string) => {
    if (sectionId) {
      if (window.location.hash === '#home' || !window.location.hash) {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      onNavigate('home');
      setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#4A5568] border-t border-[#E2E8F0] py-7">
      <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <p className="text-[#2D3748] text-center md:text-left font-medium">
          © {new Date().getFullYear()} Code Karigor – Turning website visitors into loyal customers.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-display text-[#2D3748]">
          <button
            type="button"
            onClick={() => handleNav('home', 'top')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'about-us')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'benefits')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Benefits
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'templates')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Templates
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'faqs')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Faq
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'contact')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Quick Launch
          </button>
          <button
            type="button"
            onClick={() => handleNav('admin-panel')}
            className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Admin Panel
          </button>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="text-[#003366] font-semibold hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap"
          >
            Page Builder
          </button>
        </nav>
      </div>
    </footer>
  );
};

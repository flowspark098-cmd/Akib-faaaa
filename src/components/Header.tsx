import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { Menu, X, LogIn, LogOut, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  authUser?: User | null;
  onOpenLogin?: () => void;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation,
  authUser = null,
  onOpenLogin,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'top', sectionId: 'top' },
    { name: 'Templates', id: 'templates', sectionId: 'templates' },
    { name: 'Pricing', id: 'pricing', sectionId: 'pricing' },
    { name: 'Faq', id: 'faqs', sectionId: 'faqs' },
  ];

  const userDisplayName =
    (authUser?.user_metadata?.full_name as string | undefined) ||
    authUser?.email?.split('@')[0] ||
    'Account';

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);

    if (currentPage === 'home') {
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
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E2E8F0] shadow-2xs">
      <div className="w-full max-w-[1380px] mx-auto flex items-center justify-between gap-6 px-3 sm:px-6 h-16 sm:h-[74px]">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          className="flex items-center gap-2.5 cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003366]"
        >
          <img
            src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
            alt="Code Karigor Logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover shrink-0 border border-[#E2E8F0]"
          />
          <span className="font-display text-xl sm:text-2xl font-extrabold text-[#003366] tracking-tight">
            Code Karigor
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#2D3748]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.sectionId)}
              className="hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 font-display"
            >
              {link.name}
            </button>
          ))}
          {authUser ? (
            <button
              type="button"
              onClick={() => onSignOut?.()}
              title={authUser.email || 'Account'}
              className="inline-flex items-center gap-1.5 text-[#003366] hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 font-display font-semibold"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout ({userDisplayName})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => (onOpenLogin ? onOpenLogin() : onNavigate('login'))}
              className={`inline-flex items-center gap-1.5 hover:text-[#FD7F30] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 font-display ${
                currentPage === 'login' ? 'text-[#FD7F30] font-bold' : ''
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
          )}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-5 py-2.5 bg-[#FD7F30] hover:bg-[#003366] text-white text-sm font-semibold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            ফ্রি পেজ বানান
          </button>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-3.5 py-2 bg-[#FD7F30] text-white text-xs font-semibold rounded-[5px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            ফ্রি পেজ বানান
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#003366] hover:bg-[#EDF2F7] rounded-md transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Three-Line Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] px-5 py-4 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.sectionId)}
              className="block w-full text-left py-2 text-sm font-semibold text-[#003366] hover:text-[#FD7F30] transition-colors cursor-pointer"
            >
              {link.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('admin-panel');
            }}
            className="block w-full text-left py-2 text-sm font-semibold text-[#003366] hover:text-[#FD7F30] transition-colors cursor-pointer"
          >
            Admin Panel
          </button>

          <div className="pt-2 border-t border-[#E2E8F0]">
            {authUser ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 py-1 text-xs font-semibold text-[#4A5568]">
                  <UserIcon className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                  <span className="truncate">{authUser.email || userDisplayName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSignOut?.();
                  }}
                  className="w-full py-2.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-bold rounded-[5px] flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span>লগআউট করুন</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenLogin) {
                    onOpenLogin();
                  } else {
                    onNavigate('login');
                  }
                }}
                className="w-full py-2.5 px-3 bg-[#003366] hover:bg-[#FD7F30] text-white text-sm font-bold rounded-[5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>লগইন / অ্যাকাউন্ট খুলুন</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

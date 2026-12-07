'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SoftDealLogo from '@/components/brand/soft-deal-logo';

interface NavbarProps {
  variant?: 'auto' | 'dark' | 'light';
}

export default function Navbar({ variant = 'auto' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isDark = variant !== 'light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigationItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/about', label: 'About' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDark
          ? scrolled
            ? 'bg-[#0A2540]/95 backdrop-blur-md border-b border-[#14B8A6]/20 shadow-[0_8px_32px_rgba(6,23,41,0.55)]'
            : 'bg-[#0A2540]/75 backdrop-blur-sm border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Brand Logo + Agency Tagline */}
          <Link href="/" className="group flex items-center">
            <SoftDealLogo
              theme={isDark ? 'dark' : 'light'}
              size="md"
              subtitle="Software & Digital Agency"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => {
              const active =
                pathname === item.path ||
                (item.path === '/blog' && pathname.startsWith('/blog'));
              return (
                <Link key={item.path} href={item.path} className="relative py-1 group">
                  <span
                    className={`text-sm font-medium transition-colors ${
                      isDark
                        ? active
                          ? 'text-[#F1F5F9]'
                          : 'text-[#F1F5F9]/75 hover:text-[#F1F5F9]'
                        : active
                          ? 'text-[#14B8A6] font-semibold'
                          : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                    }`}
                  >
                    {item.label}
                  </span>
                  {isDark && (
                    <span
                      className={`absolute left-0 right-0 -bottom-1 h-[2px] rounded-full transition-all duration-300 ${
                        active
                          ? 'bg-[#14B8A6] shadow-[0_0_10px_rgba(20,184,166,0.85)] opacity-100'
                          : 'bg-[#14B8A6]/70 opacity-0 group-hover:opacity-60'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right CTA (10% Orange Accent) */}
          <div className="hidden md:flex items-center">
            <Link href={pathname === '/' ? '#contact' : '/contact'}>
              {isDark ? (
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-5 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(249,115,22,0.45)] hover:bg-[#EA580C] hover:shadow-[0_0_26px_rgba(249,115,22,0.7)] transition-all"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <Button className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className={`p-2 rounded-md transition-colors ${
                isDark
                  ? 'text-[#F1F5F9] hover:bg-white/10'
                  : 'text-[#0A2540] hover:bg-slate-100'
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            className={`md:hidden pb-4 pt-2 border-t ${
              isDark
                ? 'border-[#14B8A6]/20 bg-[#0A2540]/95 backdrop-blur-md'
                : 'border-slate-100 bg-white'
            }`}
          >
            <div className="space-y-1">
              {navigationItems.map((item) => {
                const active =
                  pathname === item.path ||
                  (item.path === '/blog' && pathname.startsWith('/blog'));
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isDark
                        ? active
                          ? 'bg-[#14B8A6]/15 text-[#14B8A6]'
                          : 'text-[#F1F5F9]/85 hover:bg-white/5 hover:text-[#F1F5F9]'
                        : active
                          ? 'bg-[#14B8A6]/10 text-[#14B8A6]'
                          : 'text-[#0A2540]/80 hover:text-[#0A2540] hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="px-3 pt-3">
                <Link href={pathname === '/' ? '#contact' : '/contact'} onClick={() => setIsOpen(false)}>
                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_18px_rgba(249,115,22,0.45)] hover:bg-[#EA580C]"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

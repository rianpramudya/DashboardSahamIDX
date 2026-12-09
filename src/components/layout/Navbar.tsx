'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, Globe, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/ThemeProvider';

const navItems = [
  { href: '/', label: 'Dashboard', labelId: 'Dashboard' },
  { href: '/stocks', label: 'Stocks', labelId: 'Saham' },
  { href: '/stats', label: 'Statistics', labelId: 'Statistik' },
  { href: '/about', label: 'About', labelId: 'Tentang' },
];

export function Navbar({ locale }: { locale: string }) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const otherLocale = locale === 'id' ? 'en' : 'id';
  const pathWithoutLocale = pathname.replace(new RegExp(`^/${locale}`), '') || '/';
  const isActive = (href: string) => pathname.replace(/\/$/, '') === `/${locale}${href}`.replace(/\/$/, '');

  useEffect(() => { setIsMobileMenuOpen(false); }, [pathname]);

  return (
    <nav aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'} className="fixed inset-x-0 top-0 z-50 bg-background border-b border-border">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <Link href={`/${locale}`} className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center"><Activity className="w-5 h-5 text-primary-foreground" /></span>
            <span className="text-lg tracking-tight"><strong className="font-semibold">IDX</strong><span className="ml-1.5 font-normal text-muted-foreground">Dashboard</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-1 h-full">
            {navItems.map(item => (
              <Link key={item.href} href={`/${locale}${item.href}`} aria-current={isActive(item.href) ? 'page' : undefined}
                className={`flex items-center h-full border-b-2 px-4 text-sm transition-colors duration-150 ${isActive(item.href) ? 'border-primary text-foreground font-semibold' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}>
                {locale === 'id' ? item.labelId : item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={locale === 'id' ? 'Ganti tema' : 'Toggle theme'} className="w-11 h-11">
              {theme === 'dark' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            </Button>
            <Button variant="ghost" size="sm" asChild className="hidden sm:flex gap-2 h-11">
              <Link href={`/${otherLocale}${pathWithoutLocale}`} aria-label={locale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}><Globe className="w-4 h-4" /><span className="text-xs uppercase">{locale}</span></Link>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden w-11 h-11" aria-label={locale === 'id' ? 'Menu navigasi' : 'Navigation menu'} aria-expanded={isMobileMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-background border-t border-border p-4">
          {navItems.map(item => (
            <Link key={item.href} href={`/${locale}${item.href}`} onClick={() => setIsMobileMenuOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined}
              className={`block px-4 py-3 text-sm rounded-sm transition-colors ${isActive(item.href) ? 'bg-muted text-primary font-semibold' : 'text-muted-foreground hover:bg-muted'}`}>
              {locale === 'id' ? item.labelId : item.label}
            </Link>
          ))}
          <Link href={`/${otherLocale}${pathWithoutLocale}`} className="flex items-center gap-3 px-4 py-3 mt-2 border-t border-border text-sm text-muted-foreground"><Globe className="w-4 h-4" />Bahasa: {otherLocale.toUpperCase()}</Link>
        </div>
      )}
    </nav>
  );
}

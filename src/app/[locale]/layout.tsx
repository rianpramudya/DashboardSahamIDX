import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { ThemeProvider } from '@/components/ThemeProvider';
import '@/styles/globals.css';
import '@/styles/chart-theme.css';

export const metadata: Metadata = {
  title: 'IDX Dashboard - Indonesian Stock Market',
  description: 'Real-time visualization dashboard for Indonesian stock market data',
  keywords: ['IDX', 'Indonesian Stock Exchange', 'Saham Indonesia', 'IHSG', 'Stock Dashboard'],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#181c1b',
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'id' }];
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = params.locale;
  if (!['en', 'id'].includes(locale)) notFound();

  return (
    <ThemeProvider>
      <div lang={locale} className="min-h-[100dvh] flex flex-col bg-background text-foreground transition-colors duration-200">
        <Navbar locale={locale} />
        <main className="page-shell flex-1 pt-16 md:pt-20 pb-24 md:pb-12">
          {children}
        </main>
        <Footer locale={locale} />
        <MobileNav locale={locale} />
      </div>
    </ThemeProvider>
  );
}

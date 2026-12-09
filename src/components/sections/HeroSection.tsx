import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { t as translate } from '@/lib/i18n';

export function HeroSection({ locale = 'id' }: { locale?: string }) {
  return (
    <section className="market-hero mx-4 md:mx-6 lg:mx-8 pt-8 pb-8 md:pt-12 md:pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-16">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[.14em] uppercase text-primary mb-5">Indonesia Stock Exchange</p>
          <h1 className="hero-title">{translate(locale, 'heroTitle')}</h1>
          <p className="text-sm md:text-base leading-relaxed text-muted-foreground max-w-lg mt-5">{translate(locale, 'heroSubtitle')}</p>
          <div className="flex flex-wrap items-center gap-3 md:gap-5 mt-7">
            <Button asChild className="gap-3 h-11 px-5">
              <Link href={`/${locale}/stocks`}>{translate(locale, 'exploreStocks')}<ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button asChild variant="link" className="gap-2 text-foreground px-1">
              <Link href={`/${locale}/stats`}>{translate(locale, 'exploreStats')}<ArrowUpRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
        <div className="md:min-w-[240px] md:pb-1">
          <p className="text-xs text-muted-foreground mb-4">{translate(locale, 'realtimeData')}</p>
          <dl className="hero-coverage">
            {[
              { label: locale === 'id' ? 'Saham' : 'Stocks', value: '15' },
              { label: locale === 'id' ? 'Indeks' : 'Indices', value: '3' },
              { label: locale === 'id' ? 'Sektor' : 'Sectors', value: '7' },
            ].map(stat => <div key={stat.label}><dd>{stat.value}</dd><dt>{stat.label}</dt></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

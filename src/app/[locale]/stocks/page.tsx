import { Metadata } from 'next';
import { StockTableSection } from '@/components/sections/StockTableSection';

export const metadata: Metadata = {
  title: 'Stocks - IDX Dashboard',
  description: 'Indonesian stock movements and details',
};

interface StocksPageProps {
  params: { locale: string };
}

export default function StocksPage({ params }: StocksPageProps) {
  return (
    <div className="py-8 md:py-12 space-y-8">
      <StockTableSection locale={params.locale} showAll showSearch showFilter />
    </div>
  );
}

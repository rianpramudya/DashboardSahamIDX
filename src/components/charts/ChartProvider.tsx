'use client';

// Chart.js registration - must be imported before any chart components
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// Disable datalabels by default to prevent errors with empty datasets
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(ChartDataLabels as any).defaults = { ...(ChartDataLabels as any).defaults, display: false };

// Register all required Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartDataLabels
);

// Configure default Chart.js options
ChartJS.defaults.font.family = 'Avenir Next, Segoe UI, sans-serif';
ChartJS.defaults.responsive = true;
ChartJS.defaults.maintainAspectRatio = false;

interface ChartProviderProps {
  children: React.ReactNode;
}

export function ChartProvider({ children }: ChartProviderProps) {
  return <>{children}</>;
}

// Helper to get theme-aware chart options
export function getThemeChartOptions(isDark: boolean): Partial<ChartOptions> {
  const textColor = isDark ? '#d0d2ca' : '#454b46';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
  const tooltipBg = isDark ? '#252b28' : 'rgba(255, 255, 255, 0.95)';
  const tooltipText = isDark ? '#d0d2ca' : '#454b46';
  const tooltipBorder = isDark ? 'rgba(193, 134, 96, 0.4)' : 'rgba(0, 0, 0, 0.1)';

  return {
    animation: { duration: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450 },
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { size: 11 },
          usePointStyle: true,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: tooltipBg,
        titleColor: tooltipText,
        bodyColor: tooltipText,
        borderColor: tooltipBorder,
        borderWidth: 1,
        cornerRadius: 4,
        padding: 12,
        titleFont: { size: 12, weight: 'bold' },
        bodyFont: { size: 11 },
        displayColors: true,
        boxPadding: 4,
      },
      datalabels: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 },
        border: { display: false },
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 10 } },
        border: { display: false },
      },
    },
  };
}

export { ChartJS, ChartDataLabels };

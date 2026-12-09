// Application constants

export const APP_NAME = 'IDX Dashboard';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'Indonesian Stock Market Dashboard';

export const DEFAULT_LOCALE = 'id';
export const SUPPORTED_LOCALES = ['en', 'id'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_THEME = 'dark';
export const REFRESH_INTERVAL = 60_000; // 60 seconds
export const DEBOUNCE_DELAY = 250;
export const SEARCH_DEBOUNCE = 300;

export const API_TIMEOUT = 10_000; // 10 seconds
export const API_RETRY_COUNT = 3;
export const API_RETRY_DELAY = 1000; // 1 second initial delay

export const CHART_ANIMATION_DURATION = 2000;
export const CHART_ANIMATION_EASING = 'easeOutQuart';
export const CHART_LINE_TENSION = 0.4;
export const CHART_BAR_BORDER_RADIUS = 6;

export const CHART_COLORS = {
  primary: '#c18660',
  primaryLight: 'rgba(193, 134, 96, 0.1)',
  primaryTransparent: 'rgba(193, 134, 96, 0.2)',
  positive: '#41836c',
  positiveLight: 'rgba(65, 131, 108, 0.1)',
  positiveTransparent: 'rgba(65, 131, 108, 0.2)',
  negative: '#c86a62',
  negativeLight: 'rgba(200, 106, 98, 0.1)',
  negativeTransparent: 'rgba(200, 106, 98, 0.2)',
  warning: '#b7a36d',
  info: '#728e84',
  gridDark: 'rgba(255, 255, 255, 0.05)',
  gridLight: 'rgba(0, 0, 0, 0.05)',
  textDark: '#e2e8f0',
  textLight: '#1e293b',
};

export const SECTOR_COLORS = [
  '#c18660',
  '#728e84',
  '#a97f66',
  '#6d9d8a',
  '#b7a36d',
  '#a88288',
  '#8fa19b',
  '#8493a3',
];

export const STOCK_TICKERS = [
  'BBCA.JK',
  'BBRI.JK',
  'BMRI.JK',
  'TLKM.JK',
  'ASII.JK',
  'GOTO.JK',
  'UNVR.JK',
  'PGAS.JK',
  'ANTM.JK',
  'PTBA.JK',
  'INDF.JK',
  'ICBP.JK',
  'KLBF.JK',
  'SMGR.JK',
  'EXCL.JK',
];

export const INDICES = {
  IHSG: '^JKSE',
  LQ45: '^LQ45',
  IDX30: '^IDX30',
};

export const CACHE_DURATION = 60; // seconds

import type { Indicator } from '$lib/types/indicator';

export const indicators: Indicator[] = [
  {
    id: '1',
    slug: 'ma-crossover',
    name: 'MA Crossover Pro',
    tagline: 'Catch trend reversals early',
    description: 'Dual moving average crossover system with customizable periods.',
    price: 49,
    category: 'trend',
    features: ['50/200 SMA', 'Alerts', 'Backtest ready']
  },
  {
    id: '2',
    slug: 'rsi-momentum',
    name: 'RSI Momentum',
    tagline: 'Overbought/oversold signals',
    description: 'RSI with divergences and custom thresholds.',
    price: 39,
    category: 'momentum',
    features: ['14-period default', 'Divergence detection', 'Sound alerts']
  },
  {
    id: '3',
    slug: 'bollinger-bands',
    name: 'Bollinger Bands Pro',
    tagline: 'Volatility at a glance',
    description: 'Bollinger Bands with squeeze detection and breakout alerts.',
    price: 45,
    category: 'volatility',
    features: ['20/2 default', 'Squeeze indicator', 'Mobile alerts']
  }
];

export interface Indicator {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: 'trend' | 'momentum' | 'volatility' | 'volume';
  features: string[];
}

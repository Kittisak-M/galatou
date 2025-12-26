
export type Theme = 'dark' | 'light';
export type Language = 'en' | 'th';

export interface Service {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  tags: string[];
}

export interface Project {
  id: number;
  title: string;
  category: Record<Language, string>;
  image: string;
}

export interface Testimonial {
  id: number;
  name: Record<Language, string>;
  role: Record<Language, string>;
  content: Record<Language, string>;
  avatar: string;
  rating: number;
}

export interface PricingTier {
  name: Record<Language, string>;
  price: string;
  description: Record<Language, string>;
  features: Record<Language, string[]>;
  isPopular?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
}

export type CheckoutStep = 'cart' | 'shipping' | 'payment' | 'review';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  video?: string;
  category: 'activewear' | 'supplements' | 'mens' | 'womens';
  subcategory: string;
  description: string;
  features: string[];
  inStock: boolean;
  stockCount?: number;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  size?: string;
  flavor?: string;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface WaitlistProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  price: number;
  image: string;
  logo?: string;
  gallery?: string[];
  flavors?: string[];
  color: string;
  launchDate: string;
}

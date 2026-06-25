export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  logo: string;
};

export type BikeModel = {
  id: string;
  brand: string;
  model: string;
  slug: string;
  year?: number;
  image?: string;
};

export type AffiliateLink = {
  platform: "lazada" | "shopee" | "aliexpress" | "direct";
  url: string;
  price: number;
  label?: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  price: number;
  category: Category;
  brand: Brand;
  compatibleModels: BikeModel[];
  affiliateLinks: AffiliateLink[];
  rating: number;
  reviewCount: number;
  isTrending?: boolean;
  isFeatured?: boolean;
  tags?: string[];
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  publishedAt: string;
  author: string;
  products?: Product[];
  tags?: string[];
};

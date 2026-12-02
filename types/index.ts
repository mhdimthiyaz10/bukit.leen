export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  formattedPrice: string;
  image: string;
  description?: string;
  notes?: string[];
  volume?: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  tagline: string;
  count: number;
  image: string;
  href?: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}


export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: "hair" | "nails" | "accessories";
  tags: string[];
  stock: number;
  rating: number;
  reviewCount: number;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  category: string;
  image: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  notes?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  beforeSrc?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: string;
}
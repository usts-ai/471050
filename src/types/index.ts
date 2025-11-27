export interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  prices: MerchantPrice[];
}

export interface MerchantPrice {
  merchant: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  link: string;
  inStock: boolean;
  logo: string;
}

export interface Merchant {
  name: string;
  logo: string;
  color: string;
}

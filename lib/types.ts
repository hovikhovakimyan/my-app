export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isBestSeller: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface Order {
  id: string;
  customer: Customer;
  products: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  shippingAddress: Customer['address'];
}

export interface FilterOptions {
  category: string;
  priceRange: [number, number];
  bestSellersOnly: boolean;
  searchQuery: string;
}

export interface SortOptions {
  field: 'price' | 'name' | 'bestSeller';
  direction: 'asc' | 'desc';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  duration?: string;
}

export interface Provider {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  location: string;
  services: Service[];
}

export interface CartItem extends Service {
  quantity: number;
  providerId: string;
  providerName: string;
}

export interface User {
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  user: User;
  paymentMethod: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'cakes' | 'cookies' | 'pastries';
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderForm {
  fullName: string;
  phone: string;
  address: string;
  wilaya: string;
}


export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export type Category = 'Bangles' | 'Earrings' | 'Imitation Jewelry' | 'Toys & Gifts' | 'Accessories';

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

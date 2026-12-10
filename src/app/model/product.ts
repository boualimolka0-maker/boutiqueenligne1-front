export interface Product {
  id?: number;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category?: {
    id?: number;
    name?: string;
    description?: string;
  };
}


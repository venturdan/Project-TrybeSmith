import { Product } from './Product';

export type Order = {
  id?: number;
  userId: number;
  productId?: number[];
};

export type OrderInput = {
  id?: number;
  userId: number;
  productIds: (Product | number)[]
};

export type TResponse<D> = {
  data: D,
  status: number,
};
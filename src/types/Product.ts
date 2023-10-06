export type Product = {
  id?: number;
  name: string;
  price: string;
  orderId?: number;
};

export type ApiResponse<D> = {
  data: D,
  status: number,
};
import { Product, ApiResponse } from '../types/Product';
import ProductModel from '../database/models/product.model';

export const createProduct = async (product: Product): Promise<ApiResponse<Product>> => {
  try {
    const result = await ProductModel.create(product);
    delete result.dataValues.orderId;
    return { data: result.dataValues, status: 201 } as ApiResponse<Product>;
  } catch (error) {
    throw new Error('Failed to create product');
  }
};

export const fetchAllProducts = async (): Promise<ApiResponse<Product[]>> => {
  try {
    const result = await ProductModel.findAll() as unknown as Product[];
    return { data: result, status: 200 } as ApiResponse<Product[]>;
  } catch (error) {
    throw new Error('Failed to fetch products');
  }
};
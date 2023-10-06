import { Request, Response } from 'express';
import { createProduct, fetchAllProducts } from '../services/product.service';

export const ProductsController = async (req: Request, res: Response): Promise<void> => {
  try {
    const { body } = req;
    const { data, status } = await createProduct(body);
    res.status(status).json({ ...data });
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const fetchAll = async (_req: Request, res: Response): Promise<void> => {
  try {
    const { data, status } = await fetchAllProducts();
    res.status(status).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

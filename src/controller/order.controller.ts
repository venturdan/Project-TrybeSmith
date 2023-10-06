import { Request, Response } from 'express';
import { getAllOrders, createOrders } from '../services/order.service';

export const fetchAllOrders = async (req: Request, res: Response): Promise<void> => {
  const { data, status } = await getAllOrders();
  res.status(status).json(data);
};

export const createOrder = async (req: Request, res: Response): Promise<void> => {
  const { data, status } = await createOrders(req.body);
  res.status(status).json(data);
};
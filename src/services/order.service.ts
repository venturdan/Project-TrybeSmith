import OrderModel from '../database/models/order.model';
import ProductModel from '../database/models/product.model';
import { Order, OrderInput } from '../types/Order';
import { Product, ApiResponse } from '../types/Product';

export const getAllOrders = async (): Promise<ApiResponse<Order[]>> => {
  try {
    const ordersList = await OrderModel.findAll({
      include: [{
        model: ProductModel,
        as: 'productIds',
        attributes: ['id'],
      }],
    }) as unknown as { dataValues: { id: number; userId: number; productIds: Product[] } }[];

    const result = ordersList.map(({ dataValues }) => ({
      id: dataValues.id,
      userId: dataValues.userId,
      productIds: dataValues.productIds.map((product) => (product as Product).id),
    }));

    return { data: result, status: 200 } as ApiResponse<Order[]>;
  } catch (error) {
    throw new Error('');
  }
};

export const createOrders = async ({ productIds, userId }:
OrderInput): Promise<ApiResponse<OrderInput>> => {
  try {
    const createdOrder = await OrderModel.create({ userId });
    await Promise.all(productIds.map((id) => 
      ProductModel.update({ orderId: createdOrder.dataValues.id }, { where: { id } })));
    return { data: { userId, productIds }, status: 201 } as ApiResponse<OrderInput>;
  } catch (error) {
    throw new Error('');
  }
};

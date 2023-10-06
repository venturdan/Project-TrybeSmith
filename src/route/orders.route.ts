import { Router } from 'express';
import { fetchAllOrders, createOrder } from '../controller/order.controller';
import validationToken from '../middleware/token.validation';
import validationUser from '../middleware/user.validation';
import { listValidator } from '../middleware/product.validation';

const route = Router();

route.get('/', fetchAllOrders);
route.post('/', validationToken, validationUser, listValidator, createOrder);

export default route;
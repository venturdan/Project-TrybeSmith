import { Router } from 'express';
import { ProductsController, fetchAll } from '../controller/product.controller';
import { nameValidator, priceValidator } from '../middleware/product.validation';

const route = Router();

route.get('/', fetchAll);
route.post('/', nameValidator, priceValidator, ProductsController);

export default route;
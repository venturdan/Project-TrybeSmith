import express from 'express';
import productRoute from './route/product.route';
import ordersRoute from './route/orders.route';
import loginRoute from './route/login.route';

const app = express();

app.use(express.json());

app.use('/products', productRoute);
app.use('/orders', ordersRoute);
app.use('/login', loginRoute);

export default app;
import { Router } from 'express';
import loginController from '../controller/login.controller';
import validationLogin from '../middleware/login.validation';

const route = Router();

route.post('/', validationLogin, loginController);

export default route;
import { RequestHandler } from 'express';
import { verifyToken } from '../utils/tokenValidate';

const tokenValidator: RequestHandler = (req, res, next) => {
  const { authorization } = req.headers;
  console.log(authorization);
  if (!authorization) {
    return res.status(401).json({ message: 'Token not found' });
  }

  const noBearer = authorization.split(' ');

  const isValidToken = verifyToken(noBearer[1]);
  console.log(isValidToken);

  if (!isValidToken) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  next();
};

export default tokenValidator;
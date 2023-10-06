import { RequestHandler } from 'express';

export const nameValidator: RequestHandler = (req, res, next) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: '"name" is required' });
  } if (typeof name !== 'string') {
    return res.status(422).json({ message: '"name" must be a string' });
  } if (name.length <= 2) {
    return res.status(422).json({ message: '"name" length must be at least 3 characters long' });
  }
  next();
};

export const priceValidator: RequestHandler = (req, res, next) => {
  const { price } = req.body;
  if (!price) {
    return res.status(400).json({ message: '"price" is required' });
  } if (typeof price !== 'string') {
    return res.status(422).json({ message: '"price" must be a string' });
  } if (price.length <= 2) {
    return res.status(422).json({ message: '"price" length must be at least 3 characters long' });
  }
  next();
};

export const listValidator: RequestHandler = (req, res, next) => {
  const { productIds } = req.body;
  if (!productIds) {
    return res.status(400).json({ message: '"productIds" is required' });
  }
  if (!Array.isArray(productIds)) {
    return res.status(422).json({ message: '"productIds" must be an array' });
  }
  const isValidArray = productIds.every((id) => typeof id === 'number');
  if (!isValidArray || !productIds.length) {
    return res.status(422).json({ message: '"productIds" must include only numbers' });
  }
  next();
};
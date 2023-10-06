import { RequestHandler } from 'express';
import UserModel from '../database/models/user.model';

const userValidator: RequestHandler = async (req, res, next) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ message: '"userId" is required' });

  if (typeof userId !== 'number') {
    return res.status(422).json({ message: '"userId" must be a number' });
  }
  const user = await UserModel.findByPk(userId);
  if (!user) return res.status(404).json({ message: '"userId" not found' });
  next();
};

export default userValidator;
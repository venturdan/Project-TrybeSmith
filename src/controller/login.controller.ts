import { Request, Response } from 'express';
import authenticateUser from '../services/login.service';

const loginController = async (
  req: Request,
  res: Response,
): Promise<Response<unknown, Record<string, unknown>>> => {
  const { username, password } = req.body;
  const { message, token, status } = await authenticateUser(username, password);

  if (message) {
    return res.status(status).json({ message });
  } 
  return res.status(status).json({ token });
};

export default loginController;

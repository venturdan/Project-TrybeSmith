import Jwt from 'jsonwebtoken';

const secret: string = process.env.JWT_SECRET || 'secret';

export const createToken = (user: string): string => {
  const token = Jwt.sign(user, secret);
  return token;
};

export const verifyToken = (token: string): boolean => {
  try {
    Jwt.verify(token, secret);
    return true;
  } catch (error) {
    return false;
  }
};

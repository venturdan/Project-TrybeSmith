import bcrypt from 'bcryptjs';
import UserModel from '../database/models/user.model';
import { createToken } from '../utils/tokenValidate';
import { AuthResult } from '../types/User';

const authenticateUser = async (username: string, password: string): Promise<AuthResult> => {
  const user = await UserModel.findOne({ where: { username } });
  
  if (!user) {
    return { message: 'Username or password invalid', status: 401 };
  }

  const passwordValidator = bcrypt.compareSync(password, user.dataValues.password);

  if (!passwordValidator) {
    return { message: 'Username or password invalid', status: 401 };
  }

  return { token: createToken(user.dataValues.username), status: 200 };
};

export default authenticateUser;
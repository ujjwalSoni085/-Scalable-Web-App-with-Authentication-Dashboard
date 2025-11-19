import bcrypt from 'bcrypt';
import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { Types } from 'mongoose';
import User, { UserDocument } from './user.model';
import env from '../../config/env';
import ApiError from '../../utils/apiError';

const SALT_ROUNDS = 10;

export interface AuthPayload {
  name: string;
  email: string;
  password: string;
}

type TokenPayload = {
  userId: string;
  email: string;
  name: string;
};

const buildToken = (user: UserDocument): string => {
  const userId = (user._id as unknown as Types.ObjectId).toHexString();
  const payload: TokenPayload = {
    userId,
    email: user.email,
    name: user.name,
  };

  const secret: Secret = env.jwtSecret;
  const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'] };

  return jwt.sign(payload, secret, options);
};

export const registerUser = async (payload: AuthPayload) => {
  const existing = await User.findOne({ email: payload.email });
  if (existing) {
    throw new ApiError(409, 'Email already registered');
  }

  const hashedPassword = await bcrypt.hash(payload.password, SALT_ROUNDS);
  const user = await User.create({
    name: payload.name,
    email: payload.email.toLowerCase(),
    password: hashedPassword,
  });

  const token = buildToken(user);
  return { token, user };
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const token = buildToken(user);
  return { token, user };
};

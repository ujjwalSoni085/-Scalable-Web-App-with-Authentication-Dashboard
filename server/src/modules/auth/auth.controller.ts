import { Request, Response } from 'express';
import { loginUser, registerUser } from './auth.service';

type SignupBody = {
  name: string;
  email: string;
  password: string;
};

type LoginBody = {
  email: string;
  password: string;
};

export const signup = async (req: Request, res: Response) => {
  const { name, email, password } = req.body as SignupBody;
  const { token, user } = await registerUser({ name, email, password });

  return res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as LoginBody;
  const { token, user } = await loginUser(email, password);

  return res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
};

export const logout = (_req: Request, res: Response) =>
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });

import { Request, Response } from 'express';
import { getProfile, updateProfile } from './profile.service';

type ProfilePayload = {
  name?: string;
  bio?: string;
  avatarUrl?: string;
};

export const fetchProfile = async (req: Request, res: Response) => {
  const profile = await getProfile(req.user!.userId);

  return res.status(200).json({
    success: true,
    data: profile,
  });
};

export const patchProfile = async (req: Request, res: Response) => {
  const profile = await updateProfile(req.user!.userId, req.body as ProfilePayload);

  return res.status(200).json({
    success: true,
    message: 'Profile updated',
    data: profile,
  });
};

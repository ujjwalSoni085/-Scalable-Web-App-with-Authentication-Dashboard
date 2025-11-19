import User from '../auth/user.model';

export const getProfile = async (userId: string) => {
  const user = await User.findById(userId).select('-password');
  return user;
};

export const updateProfile = async (
  userId: string,
  payload: Partial<{ name: string; bio?: string; avatarUrl?: string }>,
) => {
  const user = await User.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  }).select('-password');

  return user;
};

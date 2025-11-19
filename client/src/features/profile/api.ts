import api from '../../libs/api-client';
import type { AuthUser } from '../auth/types';

export const fetchProfileRequest = async () => {
  const { data } = await api.get<{ data: AuthUser }>('/profile');
  return data.data;
};

export const updateProfileRequest = async (
  payload: Partial<Pick<AuthUser, 'name' | 'bio' | 'avatarUrl'>>,
) => {
  const { data } = await api.put<{ data: AuthUser }>('/profile', payload);
  return data.data;
};


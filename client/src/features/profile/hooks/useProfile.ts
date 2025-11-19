import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import type { AuthUser } from '../../auth/types';
import { fetchProfileRequest, updateProfileRequest } from '../api';

export const useProfile = () => {
  const [profile, setProfile] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchProfileRequest();
      setProfile(data);
    } catch (error) {
      toast.error('Failed to load profile. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const mutateProfile = useCallback(
    async (payload: Partial<Pick<AuthUser, 'name' | 'bio' | 'avatarUrl'>>) => {
      try {
        const updated = await updateProfileRequest(payload);
        setProfile(updated);
        toast.success('Profile updated');
      } catch (error) {
        toast.error('Unable to update profile');
        throw error;
      }
    },
    [],
  );

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  return {
    profile,
    loading,
    refresh: loadProfile,
    updateProfile: mutateProfile,
  };
};


import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { AuthUser } from '../../auth/types';
import { Card } from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Button } from '../../../components/ui/Button';

const schema = z.object({
  name: z.string().min(3, 'Name must have at least 3 characters'),
  bio: z.string().max(300, 'Bio should be under 300 characters').optional().or(z.literal('')),
  avatarUrl: z.string().url('Enter a valid URL').optional().or(z.literal('')),
});

type FormValues = z.infer<typeof schema>;

type ProfileCardProps = {
  profile: AuthUser | null;
  loading: boolean;
  onSubmit: (values: FormValues) => Promise<void>;
};

export const ProfileCard = ({ profile, loading, onSubmit }: ProfileCardProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: profile?.name ?? '',
      bio: profile?.bio ?? '',
      avatarUrl: profile?.avatarUrl ?? '',
    },
  });

  useEffect(() => {
    reset({
      name: profile?.name ?? '',
      bio: profile?.bio ?? '',
      avatarUrl: profile?.avatarUrl ?? '',
    });
  }, [profile, reset]);

  return (
    <Card title="Profile" className="h-full">
      {loading && !profile ? (
        <div className="space-y-4">
          <div className="h-4 w-1/2 animate-pulse rounded bg-slate-800" />
          <div className="h-4 w-full animate-pulse rounded bg-slate-800" />
          <div className="h-32 w-full animate-pulse rounded bg-slate-800" />
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input label="Full name" {...register('name')} error={errors.name?.message} />
          <Textarea label="Bio" rows={4} placeholder="What should people know about you?" {...register('bio')} error={errors.bio?.message} />
          <Input label="Avatar URL" placeholder="https://images.com/avatar.png" {...register('avatarUrl')} error={errors.avatarUrl?.message} />
          <Button type="submit" className="w-full" disabled={!isDirty} isLoading={isSubmitting}>
            Save changes
          </Button>
        </form>
      )}
    </Card>
  );
};


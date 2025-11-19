import { Segments, Joi } from 'celebrate';

export const updateProfileValidator = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(3).max(50),
    bio: Joi.string().max(300),
    avatarUrl: Joi.string().uri(),
  }).min(1),
};

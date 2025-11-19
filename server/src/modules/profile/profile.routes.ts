import { Router } from 'express';
import { celebrate } from 'celebrate';
import auth from '../../middleware/auth';
import { fetchProfile, patchProfile } from './profile.controller';
import { updateProfileValidator } from './profile.validation';

const router = Router();

router.use(auth);
router.get('/', fetchProfile);
router.put('/', celebrate(updateProfileValidator), patchProfile);

export default router;

import { Router } from 'express';
import { celebrate } from 'celebrate';
import { login, logout, signup } from './auth.controller';
import { loginValidator, signupValidator } from './auth.validation';

const router = Router();

router.post('/signup', celebrate(signupValidator), signup);
router.post('/login', celebrate(loginValidator), login);
router.post('/logout', logout);

export default router;

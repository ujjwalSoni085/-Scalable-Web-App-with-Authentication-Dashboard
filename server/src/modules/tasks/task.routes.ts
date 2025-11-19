import { Router } from 'express';
import { celebrate } from 'celebrate';
import auth from '../../middleware/auth';
import {
  createTaskHandler,
  deleteTaskHandler,
  getTaskHandler,
  listTaskHandler,
  updateTaskHandler,
} from './task.controller';
import {
  createTaskValidator,
  listTaskValidator,
  updateTaskValidator,
} from './task.validation';

const router = Router();

router.use(auth);
router.get('/', celebrate(listTaskValidator), listTaskHandler);
router.post('/', celebrate(createTaskValidator), createTaskHandler);
router.get('/:id', getTaskHandler);
router.patch('/:id', celebrate(updateTaskValidator), updateTaskHandler);
router.delete('/:id', deleteTaskHandler);

export default router;

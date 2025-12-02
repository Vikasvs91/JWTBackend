// src/routes/course.routes.js
import express from 'express';
import {
  createCourse,
  getCourses,
  updateCourse,
  deleteCourse,
} from '../controllers/course.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();
router.use(authMiddleware);

// CRUD routes
router.post('/', createCourse);
router.get('/', getCourses);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

export default router;

// src/routes/enrollment.routes.js
import express from 'express';
import {
  createEnrollment,
  getEnrollments,
  updateEnrollment,
  deleteEnrollment,
} from '../controllers/enrollment.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();
router.use(authMiddleware);

// CRUD routes
router.post('/', createEnrollment);
router.get('/', getEnrollments);
router.put('/:id', updateEnrollment);
router.delete('/:id', deleteEnrollment);

export default router;

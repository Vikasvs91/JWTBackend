// src/routes/admin.routes.js
import express from 'express';
import { createSubAdmin, listAdmins, updateAdmin, deleteAdmin } from '../controllers/admin.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { isMainAdmin } from '../middleware/isMainAdmin.middleware.js';

const router = express.Router();

// All routes protected by JWT
router.use(authMiddleware);

// GET /api/admin/list → List all admins
router.get('/list', listAdmins);

// POST /api/admin/create → Only Main Admin can create Sub Admins
router.post('/create', isMainAdmin, createSubAdmin);
router.put('/:id', isMainAdmin, updateAdmin);   // Edit admin
router.delete('/:id', isMainAdmin, deleteAdmin); // Delete admin

export default router;

import express from 'express';
import { createBusinessMessage, getBusinessMessages } from '../controllers/contactBusiness.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', createBusinessMessage);
router.get('/', authMiddleware, getBusinessMessages);

export default router;

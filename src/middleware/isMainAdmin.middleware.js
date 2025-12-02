// src/middleware/isMainAdmin.middleware.js

export const isMainAdmin = (req, res, next) => {
  if (!req.admin || req.admin.role !== 'super_admin') {
    return res.status(403).json({ message: 'Forbidden: Main Admin only' });
  }
  next();
};

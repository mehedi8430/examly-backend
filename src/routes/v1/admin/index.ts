import { Router } from "express";
import adminAuthRoutes from "./adminPublicRoutes/adminAuthRoutes";
import categoryRoutes from './category/categoryRoutes';

const adminRoutes = Router();

adminRoutes.use('/auth', adminAuthRoutes);
adminRoutes.use('/categories', categoryRoutes);

// admin Health check
adminRoutes.get('/check', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

export default adminRoutes;
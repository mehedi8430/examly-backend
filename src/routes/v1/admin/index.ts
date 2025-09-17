import { Router } from "express";
import adminAuthRoutes from "./adminAuthRoutes";

const adminRoutes = Router();

adminRoutes.use('/auth', adminAuthRoutes);

// admin Health check
adminRoutes.get('/check', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

export default adminRoutes;
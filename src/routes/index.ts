import { Router } from 'express';
import authRoutes from './authRoutes';
import adminRoutes from './v1/admin';
import studentRoutes from './v1/student';

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/student', studentRoutes);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;

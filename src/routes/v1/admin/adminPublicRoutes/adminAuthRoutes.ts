import { getProfile, login, logout, register } from "@/controllers/v1/admin/auth/authController";
import { protect } from "@/middleware/auth";
import { validate } from "@/middleware/validation";
import { Router } from "express";
import { body } from "express-validator";

const adminAuthRoutes = Router();

// register route
adminAuthRoutes.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  validate,
  register
);

// login route
adminAuthRoutes.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').exists().withMessage('Password is required'),
  ],
  validate,
  login
);

// logout route
adminAuthRoutes.post('/logout', protect, logout);

// get user profile
adminAuthRoutes.get('/profile', protect, getProfile);

export default adminAuthRoutes;
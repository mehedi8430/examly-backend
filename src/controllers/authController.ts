import { Admin } from '@/models';
import { sendError, sendResponse } from '@/utils/apiResponse';
import catchAsync from '@/utils/catchAsync';
import { Request, Response } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (id: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  const envExpires = process.env.JWT_EXPIRE;
  const expiresIn: SignOptions['expiresIn'] = envExpires
    ? (envExpires as unknown as SignOptions['expiresIn'])
    : ('1d' as const);

  return jwt.sign({ id }, secret, { expiresIn });
};

export const register = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const userExists = await Admin.findOne({ email });

  if (userExists) {
    sendError(res, 400, 'User already exists');
    return;
  }

  const user = await Admin.create({
    name,
    email,
    passwordHash: password,
  });

  sendResponse(res, 201, true, 'User registered successfully', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.roles,
    },
  });
});

export const login = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await Admin.findOne({ email }).select('+passwordHash');

 if (!user || !user.activeStatus || !(await bcrypt.compare(password, user.passwordHash))) {
    sendError(res, 401, 'Invalid credentials');
    return;
  }

  const token = generateToken(user._id as string);

  sendResponse(res, 200, true, 'Login successful', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.roles,
    },
    token,
  });
});

export const getProfile = catchAsync(async (req: Request, res: Response) => {
  const user = await Admin.findById(req.user?.id);

  if (!user) {
    sendError(res, 404, 'User not found');
    return;
  }

  sendResponse(res, 200, true, 'Profile retrieved successfully', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.roles,
    },
  });
});

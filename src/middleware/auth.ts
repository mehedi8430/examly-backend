import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { sendError } from '@/utils/apiResponse';
import { Admin } from '@/models';

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token: string | undefined;

    if (req.headers.authorization) {
      token = req.headers.authorization;
    }

    if (!token) {
      sendError(res, 401, 'Access denied. No token provided.');
      return;
    }

    console.log({token})

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    console.log({decoded})
    const user = await Admin.findById(decoded.id);

    if (!user) {
      sendError(res, 401, 'Token is not valid');
      return;
    }

    req.user = decoded;
    next();
  } catch (error: any) {
    console.log(error)
    sendError(res, 401, error.message);
  }
};

export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      sendError(res, 403, 'Access denied. Insufficient permissions.');
      return;
    }
    next();
  };
};

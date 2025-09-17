import { Document } from 'mongoose';

export interface IAdmin extends Document {
  name: string;
  email: string;
  passwordHash: string;
  activeStatus: boolean;
  roles: string[];
  permissions: string[];
}

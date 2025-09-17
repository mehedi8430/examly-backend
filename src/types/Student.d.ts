import { Document, Schema } from 'mongoose';

export interface IStudent extends Document {
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  profileImage?: string;
  country?: string;
  countryCode?: string;
  address?: string;
  activeStatus: boolean;
  paidExamQuota: number;
  examsCount: number;
  sectionId?: Schema.Types.ObjectId;
  emailVerifiedAt?: Date;
  phoneVerifiedAt?: Date;
}

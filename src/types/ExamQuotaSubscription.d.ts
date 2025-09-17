import { Document, Schema } from 'mongoose';

export interface IExamQuotaSubscription extends Document {
  studentId: Schema.Types.ObjectId;
  mobileNumber: string;
  paymentMethod: string;
  transactionId: string;
  coupon?: string;
  verified: boolean;
  verifiedAt?: Date;
}

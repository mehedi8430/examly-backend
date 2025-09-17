import { Document, Schema } from 'mongoose';

export interface IStudentPayment extends Document {
  studentId: Schema.Types.ObjectId;
  paymentMethod: 'bkash' | 'nagad' | 'rocket';
  mobileNumber?: string;
  transactionId: string;
  amount: number;
  coupon?: string;
  verified: boolean;
  verifiedAt?: Date;
  resourceType: 'pdf' | 'package';
  resourceId: Schema.Types.ObjectId;
}

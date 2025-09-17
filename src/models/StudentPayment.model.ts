import { Schema, model, Document } from 'mongoose';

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

const studentPaymentSchema = new Schema<IStudentPayment>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['bkash', 'nagad', 'rocket'],
      required: true,
    },
    mobileNumber: {
      type: String,
    },
    transactionId: {
      type: String,
      required: true,
      unique: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    coupon: {
      type: String,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    verifiedAt: {
      type: Date,
    },
    resourceType: {
      type: String,
      enum: ['pdf', 'package'],
      required: true,
    },
    resourceId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

studentPaymentSchema.index({ transactionId: 1 }, { unique: true });
studentPaymentSchema.index({ studentId: 1 });
studentPaymentSchema.index({ resourceType: 1, resourceId: 1 });

const StudentPayment = model<IStudentPayment>(
  'StudentPayment',
  studentPaymentSchema,
);

export default StudentPayment;

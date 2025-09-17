import { Schema, model, Document } from 'mongoose';

export interface IExamQuotaSubscription extends Document {
  studentId: Schema.Types.ObjectId;
  mobileNumber: string;
  paymentMethod: string;
  transactionId: string;
  coupon?: string;
  verified: boolean;
  verifiedAt?: Date;
}

const examQuotaSubscriptionSchema = new Schema<IExamQuotaSubscription>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    mobileNumber: {
      type: String,
      required: true,
    },
    paymentMethod: {
      type: String,
      required: true,
    },
    transactionId: {
      type: String,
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
  },
  {
    timestamps: true,
  },
);

examQuotaSubscriptionSchema.index({ studentId: 1 });
examQuotaSubscriptionSchema.index({ transactionId: 1 });

const ExamQuotaSubscription = model<IExamQuotaSubscription>(
  'ExamQuotaSubscription',
  examQuotaSubscriptionSchema,
);

export default ExamQuotaSubscription;

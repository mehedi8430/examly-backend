import { Schema, model, Document } from 'mongoose';

export interface ISubscription extends Document {
  studentId: Schema.Types.ObjectId;
  packageId: Schema.Types.ObjectId;
  expiresAt?: Date;
  isActive: boolean;
}

const subscriptionSchema = new Schema<ISubscription>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    packageId: {
      type: Schema.Types.ObjectId,
      ref: 'Package',
      required: true,
    },
    expiresAt: {
      type: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

subscriptionSchema.index({ studentId: 1 });
subscriptionSchema.index({ packageId: 1 });
subscriptionSchema.index({ studentId: 1, packageId: 1 }, { unique: true });

const Subscription = model<ISubscription>('Subscription', subscriptionSchema);

export default Subscription;

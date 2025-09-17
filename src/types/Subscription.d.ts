import { Document, Schema } from 'mongoose';

export interface ISubscription extends Document {
  studentId: Schema.Types.ObjectId;
  packageId: Schema.Types.ObjectId;
  expiresAt?: Date;
  isActive: boolean;
}

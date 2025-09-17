import { Document, Schema } from 'mongoose';

export interface IPdfSubscription extends Document {
  studentId: Schema.Types.ObjectId;
  pdfId: Schema.Types.ObjectId;
  expiresAt?: Date;
  isActive: boolean;
}

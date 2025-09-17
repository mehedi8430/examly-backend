import { Schema, model, Document } from 'mongoose';

export interface IPdfSubscription extends Document {
  studentId: Schema.Types.ObjectId;
  pdfId: Schema.Types.ObjectId;
  expiresAt?: Date;
  isActive: boolean;
}

const pdfSubscriptionSchema = new Schema<IPdfSubscription>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    pdfId: {
      type: Schema.Types.ObjectId,
      ref: 'Pdf',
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

pdfSubscriptionSchema.index({ studentId: 1 });
pdfSubscriptionSchema.index({ pdfId: 1 });
pdfSubscriptionSchema.index({ studentId: 1, pdfId: 1 }, { unique: true });

const PdfSubscription = model<IPdfSubscription>(
  'PdfSubscription',
  pdfSubscriptionSchema,
);

export default PdfSubscription;

import { Schema, model, Document } from 'mongoose';

export interface IPdf extends Document {
  title: string;
  filePath?: string;
  fileLink?: string;
  mimeType: string;
  description?: string;
  isActive: boolean;
  img?: string;
  pdfable?: {
    type: string;
    id: Schema.Types.ObjectId;
  };
}

const pdfSchema = new Schema<IPdf>(
  {
    title: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
    },
    fileLink: {
      type: String,
    },
    mimeType: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    img: {
      type: String,
    },
    pdfable: {
      type: {
        type: String,
      },
      id: {
        type: Schema.Types.ObjectId,
      },
    },
  },
  {
    timestamps: true,
  },
);

pdfSchema.index({ isActive: 1 });
pdfSchema.index({ title: 'text' });

const Pdf = model<IPdf>('Pdf', pdfSchema);

export default Pdf;

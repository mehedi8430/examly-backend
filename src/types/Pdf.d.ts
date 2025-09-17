import { Document, Schema } from 'mongoose';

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

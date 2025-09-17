import { Document, Schema } from 'mongoose';

export interface IExamType extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
  sectionId: Schema.Types.ObjectId;
}

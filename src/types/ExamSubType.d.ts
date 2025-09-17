import { Document, Schema } from 'mongoose';

export interface IExamSubType extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
  examTypeId: Schema.Types.ObjectId;
}

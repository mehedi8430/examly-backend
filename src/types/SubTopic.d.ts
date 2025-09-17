import { Document } from 'mongoose';

export interface ISubTopic extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

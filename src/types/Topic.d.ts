import { Document } from 'mongoose';

export interface ITopic extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

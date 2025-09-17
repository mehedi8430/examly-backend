import { Document } from 'mongoose';

export interface ISection extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

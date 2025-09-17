import { Document } from 'mongoose';

export interface IYear extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

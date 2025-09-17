import { Document } from 'mongoose';

export interface ISubject extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

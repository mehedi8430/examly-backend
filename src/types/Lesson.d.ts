import { Document } from 'mongoose';

export interface ILesson extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

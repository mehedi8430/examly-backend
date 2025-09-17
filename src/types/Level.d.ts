import { Document } from 'mongoose';

export interface ILevel extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

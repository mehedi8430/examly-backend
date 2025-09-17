import { Document } from 'mongoose';

export interface IGroup extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

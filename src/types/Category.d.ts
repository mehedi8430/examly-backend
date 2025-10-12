import type { Document, Types } from 'mongoose';

export interface ICategoryItem extends Document {
  name: string;
  type: string;
  value: any;
}

export interface ICategory extends Document {
  name: string;
  type: string;
  items: ICategoryItem[];
  status: boolean;
}

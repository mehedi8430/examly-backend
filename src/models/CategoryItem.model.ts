import { ICategoryItem } from '@/types';
import { Schema, model, Document } from 'mongoose';

const categoryItemSchema = new Schema<ICategoryItem>({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  value: {
    type: Schema.Types.Mixed,
    required: true,
  },
});

const CategoryItem = model<ICategoryItem>('CategoryItem', categoryItemSchema);

export default CategoryItem;

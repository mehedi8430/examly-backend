import { Document, Schema } from 'mongoose';

export interface IPackage extends Document {
  name: string;
  description?: string;
  isActive: boolean;
  durationDays?: number;
  price?: number;
  img?: string;
  discount?: number;
  discountType?: string;
  tagIds: Schema.Types.ObjectId[];
  pdfIds: Schema.Types.ObjectId[];
  category: {
    sectionId?: Schema.Types.ObjectId;
    examTypeId?: Schema.Types.ObjectId;
    examSubTypeId?: Schema.Types.ObjectId;
    additionalCategoryId?: Schema.Types.ObjectId;
  };
}

import { Schema, model, Document } from 'mongoose';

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

const packageSchema = new Schema<IPackage>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    durationDays: {
      type: Number,
    },
    price: {
      type: Number,
    },
    img: {
      type: String,
    },
    discount: {
      type: Number,
    },
    discountType: {
      type: String,
    },
    tagIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Tag',
      },
    ],
    pdfIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Pdf',
      },
    ],
    category: {
      sectionId: {
        type: Schema.Types.ObjectId,
        ref: 'Section',
      },
      examTypeId: {
        type: Schema.Types.ObjectId,
        ref: 'ExamType',
      },
      examSubTypeId: {
        type: Schema.Types.ObjectId,
        ref: 'ExamSubType',
      },
      additionalCategoryId: {
        type: Schema.Types.ObjectId,
      },
    },
  },
  {
    timestamps: true,
  },
);

packageSchema.index({ isActive: 1 });
packageSchema.index({ tagIds: 1 });
packageSchema.index({ 'category.sectionId': 1 });
packageSchema.index({ 'category.examTypeId': 1 });
packageSchema.index({ 'category.examSubTypeId': 1 });

const Package = model<IPackage>('Package', packageSchema);

export default Package;

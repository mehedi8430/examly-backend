import { Schema, model, Document } from 'mongoose';

export interface ITag extends Document {
  title: string;
  status: boolean;
  details?: string;
}

const tagSchema = new Schema<ITag>(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
    details: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

tagSchema.index({ title: 1 }, { unique: true });

const Tag = model<ITag>('Tag', tagSchema);

export default Tag;

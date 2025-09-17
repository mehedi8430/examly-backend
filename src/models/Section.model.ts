import { Schema, model, Document } from 'mongoose';

export interface ISection extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const sectionSchema = new Schema<ISection>(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    details: {
      type: String,
    },
    image: {
      type: String,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

sectionSchema.index({ title: 1 }, { unique: true });

const Section = model<ISection>('Section', sectionSchema);

export default Section;

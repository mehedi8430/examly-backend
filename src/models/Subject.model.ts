import { Schema, model, Document } from 'mongoose';

export interface ISubject extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const subjectSchema = new Schema<ISubject>(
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

subjectSchema.index({ title: 1 }, { unique: true });

const Subject = model<ISubject>('Subject', subjectSchema);

export default Subject;

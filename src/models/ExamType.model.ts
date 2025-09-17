import { Schema, model, Document } from 'mongoose';

export interface IExamType extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
  sectionId: Schema.Types.ObjectId;
}

const examTypeSchema = new Schema<IExamType>(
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
    sectionId: {
      type: Schema.Types.ObjectId,
      ref: 'Section',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

examTypeSchema.index({ title: 1 }, { unique: true });
examTypeSchema.index({ sectionId: 1 });

const ExamType = model<IExamType>('ExamType', examTypeSchema);

export default ExamType;

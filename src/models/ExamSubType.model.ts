import { Schema, model, Document } from 'mongoose';

export interface IExamSubType extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
  examTypeId: Schema.Types.ObjectId;
}

const examSubTypeSchema = new Schema<IExamSubType>(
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
    examTypeId: {
      type: Schema.Types.ObjectId,
      ref: 'ExamType',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

examSubTypeSchema.index({ title: 1 }, { unique: true });
examSubTypeSchema.index({ examTypeId: 1 });

const ExamSubType = model<IExamSubType>('ExamSubType', examSubTypeSchema);

export default ExamSubType;

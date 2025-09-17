import { Schema, model, Document } from 'mongoose';

export interface ILesson extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const lessonSchema = new Schema<ILesson>(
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

lessonSchema.index({ title: 1 }, { unique: true });

const Lesson = model<ILesson>('Lesson', lessonSchema);

export default Lesson;

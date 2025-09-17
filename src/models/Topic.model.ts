import { Schema, model, Document } from 'mongoose';

export interface ITopic extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const topicSchema = new Schema<ITopic>(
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

topicSchema.index({ title: 1 }, { unique: true });

const Topic = model<ITopic>('Topic', topicSchema);

export default Topic;

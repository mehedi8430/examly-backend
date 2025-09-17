import { Schema, model, Document } from 'mongoose';

export interface ISubTopic extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const subTopicSchema = new Schema<ISubTopic>(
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

subTopicSchema.index({ title: 1 }, { unique: true });

const SubTopic = model<ISubTopic>('SubTopic', subTopicSchema);

export default SubTopic;

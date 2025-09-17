import { Schema, model, Document } from 'mongoose';

export interface IGroup extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const groupSchema = new Schema<IGroup>(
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

groupSchema.index({ title: 1 }, { unique: true });

const Group = model<IGroup>('Group', groupSchema);

export default Group;

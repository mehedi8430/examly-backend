import { Schema, model, Document } from 'mongoose';

export interface IYear extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const yearSchema = new Schema<IYear>(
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

yearSchema.index({ title: 1 }, { unique: true });

const Year = model<IYear>('Year', yearSchema);

export default Year;

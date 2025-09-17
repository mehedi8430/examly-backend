import { Schema, model, Document } from 'mongoose';

export interface ILevel extends Document {
  title: string;
  details?: string;
  image?: string;
  status: boolean;
}

const levelSchema = new Schema<ILevel>(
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

levelSchema.index({ title: 1 }, { unique: true });

const Level = model<ILevel>('Level', levelSchema);

export default Level;

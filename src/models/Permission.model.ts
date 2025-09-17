import { Schema, model, Document } from 'mongoose';

export interface IPermission extends Document {
  name: string;
}

const permissionSchema = new Schema<IPermission>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  },
);

permissionSchema.index({ name: 1 }, { unique: true });

const Permission = model<IPermission>('Permission', permissionSchema);

export default Permission;

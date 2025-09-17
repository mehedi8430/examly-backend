import { Schema, model, Document } from 'mongoose';

export interface IAdmin extends Document {
  name: string;
  email: string;
  passwordHash: string;
  activeStatus: boolean;
  roles: string[];
  permissions: string[];
}

const adminSchema = new Schema<IAdmin>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    activeStatus: {
      type: Boolean,
      default: true,
    },
    roles: [
      {
        type: String,
      },
    ],
    permissions: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  },
);

adminSchema.index({ email: 1 }, { unique: true });
adminSchema.index({ roles: 1 });

const Admin = model<IAdmin>('Admin', adminSchema);

export default Admin;

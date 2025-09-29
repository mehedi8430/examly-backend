import { Schema, model, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IAdmin extends Document {
  name: string;
  email: string;
  password: string;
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
    password: {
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

// Hash password before saving
adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12');
  this.password = await bcrypt.hash(this.password, saltRounds);
  next();
});

adminSchema.index({ email: 1 }, { unique: true });
adminSchema.index({ roles: 1 });

const Admin = model<IAdmin>('Admin', adminSchema);

export default Admin;

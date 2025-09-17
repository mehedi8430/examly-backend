import { Schema, model, Document } from 'mongoose';

export interface IStudent extends Document {
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  profileImage?: string;
  country?: string;
  countryCode?: string;
  address?: string;
  activeStatus: boolean;
  paidExamQuota: number;
  examsCount: number;
  sectionId?: Schema.Types.ObjectId;
  emailVerifiedAt?: Date;
  phoneVerifiedAt?: Date;
}

const studentSchema = new Schema<IStudent>(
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
    phone: {
      type: String,
      unique: true,
      sparse: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    profileImage: {
      type: String,
    },
    country: {
      type: String,
    },
    countryCode: {
      type: String,
    },
    address: {
      type: String,
    },
    activeStatus: {
      type: Boolean,
      default: true,
    },
    paidExamQuota: {
      type: Number,
      default: 0,
    },
    examsCount: {
      type: Number,
      default: 0,
    },
    sectionId: {
      type: Schema.Types.ObjectId,
    },
    emailVerifiedAt: {
      type: Date,
    },
    phoneVerifiedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

studentSchema.index({ email: 1 }, { unique: true });
studentSchema.index({ phone: 1 }, { unique: true, sparse: true });

const Student = model<IStudent>('Student', studentSchema);

export default Student;

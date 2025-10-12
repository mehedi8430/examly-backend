import type { Types } from 'mongoose';

export interface IUser {
  _id: Types.ObjectId;
  email: string;
  password: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export * from './Admin.d';
export * from './Student.d';
export * from './Role.d';
export * from './Permission.d';
export * from './Section.d';
export * from './ExamType.d';
export * from './ExamSubType.d';
export * from './Group.d';
export * from './Level.d';
export * from './Subject.d';
export * from './Lesson.d';
export * from './Topic.d';
export * from './SubTopic.d';
export * from './Year.d';
export * from './Tag.d';
export * from './Package.d';
export * from './Pdf.d';
export * from './Subscription.d';
export * from './PdfSubscription.d';
export * from './Question.d';
export * from './Answer.d';
export * from './ModelTest.d';
export * from './Examination.d';
export * from './StudentPayment.d';
export * from './ExamQuotaSubscription.d';
export * from './Gallery.d';
export * from './Category.d';
export * from './CategoryItem.d';

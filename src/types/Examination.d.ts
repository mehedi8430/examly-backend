import { Document, Schema } from 'mongoose';

export interface IExamination extends Document {
  title: string;
  description?: string;
  type: string;
  isPaid: boolean;
  createdBy: Schema.Types.ObjectId;
  createdByRole: 'admin' | 'student';
  startTime: Date;
  endTime?: Date;
  studentEndedAt?: Date;
  timeLimit?: number;
  isNegativeMarkApplicable: boolean;
  classificationIds: {
    sectionIds: Schema.Types.ObjectId[];
    examTypeIds: Schema.Types.ObjectId[];
    examSubTypeIds: Schema.Types.ObjectId[];
    groupIds: Schema.Types.ObjectId[];
    subjectIds: Schema.Types.ObjectId[];
    levelIds: Schema.Types.ObjectId[];
    lessonIds: Schema.Types.ObjectId[];
    topicIds: Schema.Types.ObjectId[];
    subTopicIds: Schema.Types.ObjectId[];
  };
  isOptional?: boolean;
  isActive?: boolean;
  modelTestId?: Schema.Types.ObjectId;
  questionIds: Schema.Types.ObjectId[];
  isReviewed: boolean;
}

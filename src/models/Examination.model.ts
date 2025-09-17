import { Schema, model, Document } from 'mongoose';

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

const examinationSchema = new Schema<IExamination>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    type: {
      type: String,
      required: true,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    createdByRole: {
      type: String,
      enum: ['admin', 'student'],
      required: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
    },
    studentEndedAt: {
      type: Date,
    },
    timeLimit: {
      type: Number,
    },
    isNegativeMarkApplicable: {
      type: Boolean,
      default: false,
    },
    classificationIds: {
      sectionIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Section',
        },
      ],
      examTypeIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'ExamType',
        },
      ],
      examSubTypeIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'ExamSubType',
        },
      ],
      groupIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Group',
        },
      ],
      subjectIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Subject',
        },
      ],
      levelIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Level',
        },
      ],
      lessonIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Lesson',
        },
      ],
      topicIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Topic',
        },
      ],
      subTopicIds: [
        {
          type: Schema.Types.ObjectId,
          ref: 'SubTopic',
        },
      ],
    },
    isOptional: {
      type: Boolean,
    },
    isActive: {
      type: Boolean,
    },
    modelTestId: {
      type: Schema.Types.ObjectId,
      ref: 'ModelTest',
    },
    questionIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Question',
      },
    ],
    isReviewed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

examinationSchema.index({ type: 1 });
examinationSchema.index({ startTime: 1 });
examinationSchema.index({ isActive: 1 });
examinationSchema.index({ modelTestId: 1 });

const Examination = model<IExamination>('Examination', examinationSchema);

export default Examination;

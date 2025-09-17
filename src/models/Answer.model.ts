import { Schema, model, Document } from 'mongoose';

export interface IAnswer extends Document {
  examinationId: Schema.Types.ObjectId;
  studentId: Schema.Types.ObjectId;
  type: string;
  isAnswerSubmitted: boolean;
  isExamTimeOut: boolean;
  mcqAnswers?: any[]; // Define more specific type later
  creativeAnswers?: any[]; // Define more specific type later
  normalAnswers?: any[]; // Define more specific type later
  totalMarks?: number;
  correctCount?: number;
  totalQuestionsCount?: number;
  examStartTime?: Date;
  submissionTime?: Date;
  isSecondTimer?: boolean;
  status: string;
  comments?: string;
  isReviewed?: boolean;
}

const answerSchema = new Schema<IAnswer>(
  {
    examinationId: {
      type: Schema.Types.ObjectId,
      ref: 'Examination',
      required: true,
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    isAnswerSubmitted: {
      type: Boolean,
      default: false,
    },
    isExamTimeOut: {
      type: Boolean,
      default: false,
    },
    mcqAnswers: {
      type: Array,
    },
    creativeAnswers: {
      type: Array,
    },
    normalAnswers: {
      type: Array,
    },
    totalMarks: {
      type: Number,
    },
    correctCount: {
      type: Number,
    },
    totalQuestionsCount: {
      type: Number,
    },
    examStartTime: {
      type: Date,
    },
    submissionTime: {
      type: Date,
    },
    isSecondTimer: {
      type: Boolean,
    },
    status: {
      type: String,
      required: true,
    },
    comments: {
      type: String,
    },
    isReviewed: {
      type: Boolean,
    },
  },
  {
    timestamps: true,
  },
);

answerSchema.index({ examinationId: 1 });
answerSchema.index({ studentId: 1 });
answerSchema.index({ examinationId: 1, studentId: 1 }, { unique: true });

const Answer = model<IAnswer>('Answer', answerSchema);

export default Answer;

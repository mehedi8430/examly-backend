import { Document, Schema } from 'mongoose';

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

import { Document, Schema } from 'mongoose';

export interface IQuestion extends Document {
  title: string;
  description?: string;
  images?: string[];
  isPaid: boolean;
  isFeatured: boolean;
  type: 'mcq' | 'creative' | 'normal';
  mark: number;
  status: boolean;
  createdBy?: Schema.Types.ObjectId;
  editedBy?: Schema.Types.ObjectId;
  tags?: string;
  classification: {
    sectionId?: Schema.Types.ObjectId;
    examTypeId?: Schema.Types.ObjectId;
    examSubTypeId?: Schema.Types.ObjectId;
    groupId?: Schema.Types.ObjectId;
    levelId?: Schema.Types.ObjectId;
    subjectId?: Schema.Types.ObjectId;
    lessonId?: Schema.Types.ObjectId;
    topicId?: Schema.Types.ObjectId;
    subTopicId?: Schema.Types.ObjectId;
  };
  mcqOptions?: {
    serial?: number;
    text: string;
    images?: string[];
    isCorrect: boolean;
    description?: string;
  }[];
  creativeParts?: {
    type: 'a' | 'b' | 'c' | 'd';
    text: string;
    description?: string;
  }[];
  normalText?: {
    description: string;
  };
}

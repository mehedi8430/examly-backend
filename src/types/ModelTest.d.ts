import { Document, Schema } from 'mongoose';

export interface IModelTest extends Document {
  packageId: Schema.Types.ObjectId;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  isActive: boolean;
  passMark: number;
  fullMark: number;
  questionIds: Schema.Types.ObjectId[];
  category: {
    groupId?: Schema.Types.ObjectId;
    levelId?: Schema.Types.ObjectId;
    subjectId?: Schema.Types.ObjectId;
    lessonId?: Schema.Types.ObjectId;
    topicId?: Schema.Types.ObjectId;
    subTopicId?: Schema.Types.ObjectId;
  };
  examIds: Schema.Types.ObjectId[];
}

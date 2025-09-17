import { Schema, model, Document } from 'mongoose';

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

const modelTestSchema = new Schema<IModelTest>(
  {
    packageId: {
      type: Schema.Types.ObjectId,
      ref: 'Package',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    passMark: {
      type: Number,
      required: true,
    },
    fullMark: {
      type: Number,
      required: true,
    },
    questionIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Question',
      },
    ],
    category: {
      groupId: {
        type: Schema.Types.ObjectId,
        ref: 'Group',
      },
      levelId: {
        type: Schema.Types.ObjectId,
        ref: 'Level',
      },
      subjectId: {
        type: Schema.Types.ObjectId,
        ref: 'Subject',
      },
      lessonId: {
        type: Schema.Types.ObjectId,
        ref: 'Lesson',
      },
      topicId: {
        type: Schema.Types.ObjectId,
        ref: 'Topic',
      },
      subTopicId: {
        type: Schema.Types.ObjectId,
        ref: 'SubTopic',
      },
    },
    examIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Examination',
      },
    ],
  },
  {
    timestamps: true,
  },
);

modelTestSchema.index({ packageId: 1 });
modelTestSchema.index({ isActive: 1 });
modelTestSchema.index({ startTime: 1 });
modelTestSchema.index({ endTime: 1 });

const ModelTest = model<IModelTest>('ModelTest', modelTestSchema);

export default ModelTest;

import { Schema, model, Document } from 'mongoose';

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

const questionSchema = new Schema<IQuestion>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    images: [
      {
        type: String,
      },
    ],
    isPaid: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      enum: ['mcq', 'creative', 'normal'],
      required: true,
    },
    mark: {
      type: Number,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
    editedBy: {
      type: Schema.Types.ObjectId,
    },
    tags: {
      type: String,
    },
    classification: {
      sectionId: {
        type: Schema.Types.ObjectId,
        ref: 'Section',
      },
      examTypeId: {
        type: Schema.Types.ObjectId,
        ref: 'ExamType',
      },
      examSubTypeId: {
        type: Schema.Types.ObjectId,
        ref: 'ExamSubType',
      },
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
    mcqOptions: [
      {
        serial: {
          type: Number,
        },
        text: {
          type: String,
          required: true,
        },
        images: [
          {
            type: String,
          },
        ],
        isCorrect: {
          type: Boolean,
          required: true,
        },
        description: {
          type: String,
        },
      },
    ],
    creativeParts: [
      {
        type: {
          type: String,
          enum: ['a', 'b', 'c', 'd'],
          required: true,
        },
        text: {
          type: String,
          required: true,
        },
        description: {
          type: String,
        },
      },
    ],
    normalText: {
      description: {
        type: String,
      },
    },
  },
  {
    timestamps: true,
  },
);

questionSchema.index({ type: 1 });
questionSchema.index({ status: 1 });
questionSchema.index({ 'classification.sectionId': 1 });
questionSchema.index({ 'classification.examTypeId': 1 });
questionSchema.index({ 'classification.groupId': 1 });
questionSchema.index({ title: 'text' });

const Question = model<IQuestion>('Question', questionSchema);

export default Question;

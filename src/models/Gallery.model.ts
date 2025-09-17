import { Schema, model, Document } from 'mongoose';

export interface IGallery extends Document {
  imagePath: string;
  imageName: string;
  imageSize: number;
  imageFormat: string;
}

const gallerySchema = new Schema<IGallery>(
  {
    imagePath: {
      type: String,
      required: true,
    },
    imageName: {
      type: String,
      required: true,
    },
    imageSize: {
      type: Number,
      required: true,
    },
    imageFormat: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

gallerySchema.index({ imageName: 1 });

const Gallery = model<IGallery>('Gallery', gallerySchema);

export default Gallery;

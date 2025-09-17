import { Document } from 'mongoose';

export interface IGallery extends Document {
  imagePath: string;
  imageName: string;
  imageSize: number;
  imageFormat: string;
}

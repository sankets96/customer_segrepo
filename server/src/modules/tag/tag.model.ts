import mongoose, { Schema, Document } from 'mongoose';

export interface ITag extends Document {
  name: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

const TagSchema = new Schema<ITag>(
  {
    name: { type: String, required: true, unique: true },
    color: { type: String, required: true, default: '#6366f1' },
  },
  { timestamps: true }
);

export const Tag = mongoose.model<ITag>('Tag', TagSchema);
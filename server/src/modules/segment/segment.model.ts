import mongoose, { Schema, Document } from 'mongoose';

export interface ISegmentRule {
  field: string;
  operator: string;
  value: string | number;
}

export interface ISegment extends Document {
  name: string;
  rules: ISegmentRule[];
  createdAt: Date;
  updatedAt: Date;
}

const SegmentRuleSchema = new Schema<ISegmentRule>({
  field: { type: String, required: true },
  operator: { type: String, required: true },
  value: { type: Schema.Types.Mixed, required: true },
}, { _id: false });

const SegmentSchema = new Schema<ISegment>(
  {
    name: { type: String, required: true, unique: true },
    rules: [SegmentRuleSchema],
  },
  { timestamps: true }
);

export const Segment = mongoose.model<ISegment>('Segment', SegmentSchema);
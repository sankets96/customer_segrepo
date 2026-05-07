import { Segment, ISegment, ISegmentRule } from './segment.model.js';

interface SegmentRuleInput {
  field: string;
  operator: string;
  value: string | number;
}

interface SegmentInput {
  name: string;
  rules: SegmentRuleInput[];
}

interface SegmentUpdateInput {
  name?: string;
  rules?: SegmentRuleInput[];
}

export const segmentResolvers = {
  Query: {
    segments: async () => {
      return Segment.find().sort({ createdAt: -1 });
    },

    segment: async (_: unknown, { id }: { id: string }) => {
      return Segment.findById(id);
    },
  },

  Mutation: {
    createSegment: async (_: unknown, { input }: { input: SegmentInput }) => {
      const segment = new Segment({
        name: input.name,
        rules: input.rules || [],
      });
      return segment.save();
    },

    updateSegment: async (_: unknown, { id, input }: { id: string; input: SegmentUpdateInput }) => {
      const updateData: Partial<ISegment> = {};

      if (input.name !== undefined) updateData.name = input.name;
      if (input.rules !== undefined) updateData.rules = input.rules;

      return Segment.findByIdAndUpdate(id, updateData, { new: true });
    },

    deleteSegment: async (_: unknown, { id }: { id: string }) => {
      const result = await Segment.findByIdAndDelete(id);
      return !!result;
    },
  },
};